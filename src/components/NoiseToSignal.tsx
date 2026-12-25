"use client"; // needed in the Next.js app router, harmless elsewhere

// npm i three @react-three/fiber @react-three/drei
// Put noise-to-signal.glb in /public
import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Html, Lightformer, useAnimations, useGLTF } from "@react-three/drei";

const URL = "/noise-to-signal.glb";

export type Palette = {
  accent?: string; // trend line, donut slice, outlier cubes
  low?: string; // short bars
  mid?: string; // middle bars
  high?: string; // tall bars
  loose?: string; // floating cubes
  base?: string; // slab
};

const MATERIALS: Record<keyof Palette, string> = {
  accent: "Accent", low: "Bars_Low", mid: "Bars_Mid", high: "Bars_High", loose: "Loose", base: "Base",
};

function Model({ palette, labels, onReady }: { palette: Palette; labels: readonly string[]; onReady?: () => void }) {
  const group = useRef<THREE.Group>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { scene, animations, materials } = useGLTF(URL) as any;
  const { actions } = useAnimations(animations, group);
  const still = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  // Interaction state (see the turntable section below)
  const spin = useRef<THREE.Group>(null);
  const angle = useRef(0); // from dragging
  const velocity = useRef(0); // rad/s, the fling after a drag
  const tilt = useRef(0); // small turn toward the mouse while hovering
  const drag = useRef({ active: false, id: -1, x: 0, t: 0 });
  const hovering = useRef(false);
  const holdUntil = useRef(0); // keeps the labels up briefly after the visitor leaves (ms)
  const reveal = useRef(0); // 0 = labels hidden, 1 = fully shown
  const el = useThree((s) => s.gl.domElement);

  // useGLTF suspends until the file has loaded, so reaching this effect means the model is in the scene
  useEffect(() => { onReady?.(); }, [onReady]);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    scene.traverse((o: any) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  }, [scene]);

  useEffect(() => {
    for (const key of Object.keys(MATERIALS) as (keyof Palette)[]) {
      const color = palette[key];
      if (color) materials[MATERIALS[key]]?.color.set(color);
    }
  }, [materials, palette]);

  useEffect(() => {
    if (still) return; // the file's resting pose is already the finished chart
    const intro = actions.Assemble;
    const idle = actions.Idle;
    if (intro) {
      intro.reset().setLoop(THREE.LoopOnce, 1);
      // eslint-disable-next-line react-hooks/immutability -- standard three.js AnimationAction setup
      intro.clampWhenFinished = true;
      intro.play();
    }
    idle?.reset().play();
    return () => { intro?.stop(); idle?.stop(); };
  }, [actions, still]);

  // Turntable: the model rests until the visitor engages. Hover or touch reveals the labels;
  // dragging left/right turns model and labels together, 360°. The canvas wrapper uses
  // touch-action: pan-y, so a vertical swipe on a phone still scrolls the page.
  useEffect(() => {
    const keep = (ms: number) => { holdUntil.current = performance.now() + ms; };
    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") hovering.current = true; };
    const leave = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hovering.current = false;
      keep(HOLD_MOUSE_MS);
    };
    const down = (e: PointerEvent) => {
      drag.current = { active: true, id: e.pointerId, x: e.clientX, t: e.timeStamp };
      velocity.current = 0;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      const d = drag.current;
      if (!d.active || e.pointerId !== d.id) return;
      const delta = (e.clientX - d.x) * DRAG_SPEED;
      const dt = Math.max((e.timeStamp - d.t) / 1000, 1 / 240);
      angle.current += delta;
      velocity.current = still ? 0 : THREE.MathUtils.lerp(velocity.current, delta / dt, 0.5); // for the fling
      d.x = e.clientX;
      d.t = e.timeStamp;
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== drag.current.id) return;
      drag.current.active = false;
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      keep(e.pointerType === "mouse" ? HOLD_MOUSE_MS : HOLD_TOUCH_MS);
    };
    const events = { pointerenter: enter, pointerleave: leave, pointerdown: down, pointermove: move, pointerup: up, pointercancel: up };
    for (const [name, fn] of Object.entries(events)) el.addEventListener(name, fn as EventListener);
    return () => {
      for (const [name, fn] of Object.entries(events)) el.removeEventListener(name, fn as EventListener);
    };
  }, [el, still]);

  useFrame((state, dt) => {
    if (!spin.current) return;
    const dragging = drag.current.active;
    const shown = hovering.current || dragging || performance.now() < holdUntil.current;
    reveal.current = still ? Number(shown) : THREE.MathUtils.damp(reveal.current, Number(shown), shown ? 6 : 3, dt);

    if (!dragging) {
      velocity.current = THREE.MathUtils.damp(velocity.current, 0, 2.5, dt); // fling slows to a stop
      angle.current += velocity.current * dt;
    }
    if (!still && !dragging) {
      tilt.current = THREE.MathUtils.damp(tilt.current, hovering.current ? state.pointer.x * 0.25 : 0, 3, dt);
    }
    const { rotation } = spin.current;
    rotation.y = angle.current + tilt.current;
    if (!still) rotation.x = THREE.MathUtils.damp(rotation.x, hovering.current ? -state.pointer.y * 0.08 : 0, 3, dt);
  });

  // Outer group turns about the sculpture's centre rather than the world origin
  return (
    <group ref={spin} position={PIVOT}>
      <group position={[-PIVOT[0], 0, -PIVOT[2]]}>
        <group ref={group}><primitive object={scene} /></group>
      </group>
      <TechLabels labels={labels} reveal={reveal} still={still} />
    </group>
  );
}

const DRAG_SPEED = 0.01; // rad per pixel dragged
const HOLD_MOUSE_MS = 1200; // labels linger this long after the mouse leaves
const HOLD_TOUCH_MS = 3000; // and this long after a finger lifts
const PIVOT: [number, number, number] = [-0.5, 0, 0]; // centre of the sculpture's footprint

// Labels sit on an oval ring around the sculpture, at staggered heights so they don't line up
const RING = { x: 4, z: 2.6 };
const HEIGHTS = [3.3, 1.1, 2.5, 0.4, 3.0, 1.7, 0.8, 2.2];
const STAGGER = 0.08; // reveal delay between neighbouring labels, as a fraction of the fade
const _pos = new THREE.Vector3();
const _pivot = new THREE.Vector3(...PIVOT);

function TechLabels({ labels, reveal, still }: { labels: readonly string[]; reveal: RefObject<number>; still: boolean }) {
  const anchors = useRef<(THREE.Group | null)[]>([]);
  const chips = useRef<(HTMLDivElement | null)[]>([]);
  const spots = useMemo(
    () => labels.map((_, i) => {
      const a = (i / labels.length) * Math.PI * 2 + 0.4;
      return [Math.sin(a) * RING.x, HEIGHTS[i % HEIGHTS.length], Math.cos(a) * RING.z] as const;
    }),
    [labels],
  );

  useFrame((state) => {
    const n = labels.length;
    for (let i = 0; i < n; i++) {
      const anchor = anchors.current[i];
      const chip = chips.current[i];
      if (!anchor || !chip) continue;
      if (!still) anchor.position.y = spots[i][1] + Math.sin(state.clock.elapsedTime * 0.8 + i * 1.7) * 0.06;

      // Pop in one after another, then fade labels at the back of the ring so the front reads first
      const t = THREE.MathUtils.clamp(reveal.current * (1 + STAGGER * n) - STAGGER * i, 0, 1);
      anchor.getWorldPosition(_pos).sub(_pivot);
      const front = THREE.MathUtils.clamp((_pos.dot(VIEW) / RING.x + 1) / 2, 0, 1);
      chip.style.opacity = String(t * (0.3 + 0.7 * front));
      chip.style.transform = `scale(${(0.8 + 0.2 * t) * (0.82 + 0.18 * front)})`;
      chip.style.visibility = t > 0.01 ? "visible" : "hidden";
    }
  });

  return labels.map((label, i) => (
    <group key={label} ref={(g) => { anchors.current[i] = g; }} position={spots[i]}>
      <Html center pointerEvents="none" zIndexRange={[10, 0]}>
        <div
          ref={(d) => { chips.current[i] = d; }}
          style={{ opacity: 0, visibility: "hidden" }}
          className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-blue/20 bg-paper/85 px-3 py-1 font-sans text-xs font-medium text-ink shadow-sm backdrop-blur-sm"
        >
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          {label}
        </div>
      </Html>
    </group>
  ));
}

// Keeps the whole sculpture in frame at any aspect ratio, phones included
const TARGET = new THREE.Vector3(-0.5, 1.2, 0);
const VIEW = new THREE.Vector3(-4.9, 5.4, 12.7).normalize();
function FitCamera() {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const { width, height } = useThree((s) => s.size);
  useLayoutEffect(() => {
    const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const distance = Math.max(3.5 / t, 5 / (t * (width / height)));
    camera.position.copy(TARGET).addScaledVector(VIEW, distance);
    camera.lookAt(TARGET);
  }, [camera, width, height]);
  return null;
}

const NONE: Palette = {};
const NO_LABELS: readonly string[] = [];

/** Fills its parent, so give the parent a height. Background is transparent. */
export default function NoiseToSignal({
  palette = NONE,
  labels = NO_LABELS,
  onReady,
}: {
  palette?: Palette;
  labels?: readonly string[];
  /** Called once the model has loaded, e.g. to hide a poster shown in its place */
  onReady?: () => void;
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ fov: 30 }}
      gl={{ toneMapping: THREE.NeutralToneMapping }}
      style={{ touchAction: "pan-y" }}
      role="img"
      aria-label={
        "Loose data cubes settling into a rising 3D bar chart with a trend line and donut chart" +
        (labels.length ? `, surrounded by labels: ${labels.join(", ")}` : "")
      }
    >
      <FitCamera />
      <directionalLight position={[-5, 9, 6]} intensity={2.2} castShadow shadow-mapSize={[2048, 2048]} shadow-radius={6} shadow-bias={-0.0004} shadow-normalBias={0.03}>
        <orthographicCamera attach="shadow-camera" args={[-7, 7, 7, -7, 1, 25]} />
      </directionalLight>
      <Environment resolution={128}>
        <color attach="background" args={["#b9c6cc"]} />
        <Lightformer position={[0, 6, 2]} rotation-x={Math.PI / 2} scale={8} intensity={2} />
        <Lightformer position={[6, 2, 4]} rotation-y={-Math.PI / 2} scale={5} intensity={1} />
      </Environment>
      <Model palette={palette} labels={labels} onReady={onReady} />
      <ContactShadows position={[0, -0.9, 0]} scale={14} blur={2.6} opacity={0.35} far={3} />
    </Canvas>
  );
}

useGLTF.preload(URL);
