"use client";

// Shared stage for every 3D section: lighting, camera fit, lazy loading and pausing off screen.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, useGLTF } from "@react-three/drei";

export type Palette = {
  accent?: string; low?: string; mid?: string; high?: string; loose?: string; base?: string;
};
const MATERIALS: Record<keyof Palette, string> = {
  accent: "Accent", low: "Bars_Low", mid: "Bars_Mid", high: "Bars_High", loose: "Loose", base: "Base",
};
const NONE: Palette = {};

export const damp = THREE.MathUtils.damp;
export const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Model = {
  scene: THREE.Group;
  nodes: Record<string, THREE.Object3D>;
  materials: Record<string, THREE.MeshStandardMaterial>;
  animations: THREE.AnimationClip[];
};

/** Loads a .glb from /public, turns on shadows and applies the palette. */
export function useModel(url: string, palette: Palette = NONE) {
  const gltf = useGLTF(url) as unknown as Model;
  useLayoutEffect(() => {
    gltf.scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      o.castShadow = o.receiveShadow = (o.material as THREE.Material).name !== "Glass";
    });
  }, [gltf]);
  useLayoutEffect(() => {
    for (const key of Object.keys(MATERIALS) as (keyof Palette)[]) {
      const color = palette[key];
      if (color) gltf.materials[MATERIALS[key]]?.color.set(color);
    }
  }, [gltf, palette]);
  return gltf;
}

/** A ref that is true while the pointer is over the canvas. */
export function useHover() {
  const el = useThree((s) => s.gl.domElement);
  const over = useRef(false);
  useEffect(() => {
    const on = () => { over.current = true; };
    const off = () => { over.current = false; };
    el.addEventListener("pointerenter", on);
    el.addEventListener("pointermove", on);
    el.addEventListener("pointerleave", off);
    return () => {
      el.removeEventListener("pointerenter", on);
      el.removeEventListener("pointermove", on);
      el.removeEventListener("pointerleave", off);
    };
  }, [el]);
  return over;
}

/** Leans its contents toward the pointer. */
export function Tilt({ children, x = 0.08, y = 0.22 }: { children: ReactNode; x?: number; y?: number }) {
  const ref = useRef<THREE.Group>(null);
  const over = useHover();
  useFrame(({ pointer }, dt) => {
    if (!ref.current || prefersStill()) return;
    const r = ref.current.rotation;
    r.y = damp(r.y, over.current ? pointer.x * y : 0, 3, dt);
    r.x = damp(r.x, over.current ? -pointer.y * x : 0, 3, dt);
  });
  return <group ref={ref}>{children}</group>;
}

type V3 = [number, number, number];

// Keeps the model in frame at any aspect ratio, phones included
function FitCamera({ center, half, view }: { center: V3; half: [number, number]; view: V3 }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const { width, height } = useThree((s) => s.size);
  const key = [...center, ...half, ...view].join();
  useLayoutEffect(() => {
    const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const distance = Math.max(half[1] / t, half[0] / (t * (width / height)));
    const target = new THREE.Vector3(...center);
    camera.position.copy(target).addScaledVector(new THREE.Vector3(...view).normalize(), distance);
    camera.lookAt(target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [camera, width, height, key]);
  return null;
}

function Ready({ onReady }: { onReady: () => void }) {
  const frames = useRef(0);
  useFrame(() => { if (++frames.current === 3) onReady(); });
  return null;
}

function hasWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch { return false; }
}

export default function SceneCanvas({
  children, label, poster, center = [0, 0, 0], half, view = [-4.9, 5.4, 12.7], floor = -0.9,
}: {
  children: ReactNode;
  /** Read out by screen readers */
  label: string;
  /** Still shown while loading, and kept if WebGL is unavailable */
  poster: string;
  center?: V3;
  /** Half the width and height that must stay visible, in scene units */
  half: [number, number];
  view?: V3;
  floor?: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!host.current) return;
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (e.isIntersecting && hasWebGL()) setMounted(true);
    }, { rootMargin: "200px 0px" });
    io.observe(host.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={host} role="img" aria-label={label} style={{ position: "relative", width: "100%", height: "100%" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" loading="lazy" style={{
        position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain",
        opacity: ready ? 0 : 1, transition: "opacity .3s", pointerEvents: "none",
      }} />
      {mounted && (
        <Canvas
          shadows
          dpr={[1, 1.75]}
          frameloop={visible ? "always" : "never"}
          camera={{ fov: 30 }}
          gl={{ toneMapping: THREE.NeutralToneMapping }}
          style={{ position: "absolute", inset: 0, touchAction: "pan-y", opacity: ready ? 1 : 0, transition: "opacity .3s" }}
        >
          <FitCamera center={center} half={half} view={view} />
          <directionalLight position={[-5, 9, 6]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} shadow-radius={5} shadow-bias={-0.0004} shadow-normalBias={0.03}>
            <orthographicCamera attach="shadow-camera" args={[-7, 7, 7, -7, 1, 25]} />
          </directionalLight>
          <Environment resolution={128} frames={1}>
            <color attach="background" args={["#b9c6cc"]} />
            <Lightformer position={[0, 6, 2]} rotation-x={Math.PI / 2} scale={8} intensity={2} />
            <Lightformer position={[6, 2, 4]} rotation-y={-Math.PI / 2} scale={5} intensity={1} />
          </Environment>
          {children}
          <ContactShadows position={[0, floor, 0]} scale={12} blur={2.4} opacity={0.35} far={4} resolution={256} />
          <Ready onReady={() => setReady(true)} />
        </Canvas>
      )}
    </div>
  );
}
