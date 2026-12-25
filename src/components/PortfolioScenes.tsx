"use client";
/* eslint-disable react-hooks/immutability -- three.js objects are moved by mutating them inside the frame loop */

// Interactive 3D for the About, Skills, Projects, Process and Contact sections.
// Each fills its parent, so give the parent a height.
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import SceneCanvas, { Tilt, damp, prefersStill, useHover, useModel, type Palette } from "./SceneCanvas";

type SceneProps = { palette?: Palette };
type PickProps = SceneProps & {
  /** Which part is highlighted. Leave out to let the scene manage it. */
  active?: number;
  /** Fires when a part is hovered or tapped */
  onActiveChange?: (index: number) => void;
};

// Finds the numbered part ("Layer_2", "Panel_0") that was hit
function partOf(object: THREE.Object3D | null, prefix: string) {
  for (let o = object; o; o = o.parent) if (o.name.startsWith(prefix)) return Number(o.name.slice(prefix.length));
  return -1;
}
function usePick(prefix: string, { active, onActiveChange }: PickProps, initial: number) {
  const [own, setOwn] = useState(initial);
  const current = active ?? own;
  const pick = (e: ThreeEvent<PointerEvent> | ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const i = partOf(e.object, prefix);
    if (i < 0 || i === current) return;
    setOwn(i);
    onActiveChange?.(i);
  };
  return [current, { onPointerMove: pick, onClick: pick }] as const;
}
function useParts(nodes: Record<string, THREE.Object3D>, prefix: string) {
  return useMemo(
    () => Object.keys(nodes).filter((n) => n.startsWith(prefix)).map((n) => nodes[n]),
    [nodes, prefix],
  );
}

/* About: the lens follows the pointer and uncovers a hidden rising trend */
const isInsight = (x: number, z: number) => z === [6, 5, 5, 4, 3, 3, 2, 1][x];

function Lens({ palette }: SceneProps) {
  const { scene, nodes, materials } = useModel("/about-lens.glb", palette);
  const over = useHover();
  const tools = useMemo(() => ({ plane: new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.4), hit: new THREE.Vector3(), spot: new THREE.Vector3(0.6, 0.4, -0.35) }), []);
  const cells = useMemo(() => Object.keys(nodes).filter((n) => n.startsWith("Cell_")).map((n) => {
    const [, x, z] = n.split("_").map(Number);
    const mesh = nodes[n].children[0] as THREE.Mesh;
    return { node: nodes[n], mesh, plain: mesh.material, insight: isInsight(x, z) };
  }), [nodes]);

  useFrame(({ clock, raycaster, pointer, camera }, dt) => {
    // Aim at a spot on the grid, then hold the lens on the line from the camera to that spot
    const { plane, hit, spot } = tools;
    let x = 0.6, z = -0.35;
    if (over.current) {
      raycaster.setFromCamera(pointer, camera);
      if (raycaster.ray.intersectPlane(plane, hit)) ({ x, z } = hit);
    } else if (!prefersStill()) {
      x = Math.sin(clock.elapsedTime * 0.5) * 1.7;
      z = -x * 0.72 + 0.1;
    }
    spot.x = damp(spot.x, THREE.MathUtils.clamp(x, -2, 2), 6, dt);
    spot.z = damp(spot.z, THREE.MathUtils.clamp(z, -2, 2), 6, dt);
    nodes.Lens.position.copy(camera.position).sub(spot);
    nodes.Lens.position.multiplyScalar((1.6 - spot.y) / nodes.Lens.position.y).add(spot);
    for (const c of cells) {
      const d = Math.hypot(c.node.position.x - spot.x, c.node.position.z - spot.z);
      const near = 1 - THREE.MathUtils.smoothstep(d, 0.55, 1.35);
      c.node.scale.y = damp(c.node.scale.y, 1 + near * (c.insight ? 3.2 : 0.7), 9, dt);
      c.node.position.y = 0.15 * c.node.scale.y - 0.04;
      c.mesh.material = c.insight && near > 0.35 ? materials.Accent : c.plain;
    }
  });
  return <primitive object={scene} />;
}
export function AboutLens({ palette }: SceneProps) {
  return (
    <SceneCanvas poster="/about-lens-poster.webp" center={[0.2, -0.1, 0.2]} half={[4.6, 4.0]} view={[-4, 9, 11]}
      label="A magnifying glass moving over a grid of data, revealing a rising pattern">
      <Lens palette={palette} />
    </SceneCanvas>
  );
}

/* Skills: 0 = data, 1 = analysis, 2 = storytelling */
function Stack(props: PickProps) {
  const { scene, nodes } = useModel("/skills-stack.glb", props.palette);
  const layers = useParts(nodes, "Layer_");
  const [active, handlers] = usePick("Layer_", props, 2);
  useFrame(({ clock }, dt) => {
    layers.forEach((l, i) => {
      const bob = prefersStill() ? 0 : Math.sin(clock.elapsedTime * 1.2 + i) * 0.04;
      const spread = i > active ? 0.55 : i < active ? -0.05 : 0.15;
      l.position.y = damp(l.position.y, [0, 1.55, 2.75][i] + spread + bob, 5, dt);
      l.position.z = damp(l.position.z, i === active ? 0.75 : 0, 5, dt);
      l.scale.setScalar(damp(l.scale.x, i === active ? 1.08 : 0.9, 5, dt));
    });
  });
  return <primitive object={scene} {...handlers} />;
}
export function SkillsStack(props: PickProps) {
  return (
    <SceneCanvas poster="/skills-stack-poster.webp" center={[0, 1.75, 0]} half={[3.4, 4.1]} view={[5.4, 6, 12]} floor={-1.3}
      label="Three stacked layers: a database, a spreadsheet and a chart">
      <Tilt><Stack {...props} /></Tilt>
    </SceneCanvas>
  );
}

/* Projects: 0 = bars, 1 = trend, 2 = donut, 3 = heatmap */
function Wall(props: PickProps) {
  const { scene, nodes } = useModel("/projects-dashboard.glb", props.palette);
  const panels = useParts(nodes, "Panel_");
  const [active, handlers] = usePick("Panel_", props, 0);
  useFrame(({ clock }, dt) => {
    panels.forEach((p, i) => {
      const on = i === active;
      const bob = prefersStill() ? 0 : Math.sin(clock.elapsedTime + i * 1.6) * 0.06;
      p.position.z = damp(p.position.z, (on ? 0.95 : -0.2) + bob, 6, dt);
      p.position.x = damp(p.position.x, (i % 2 ? 1 : -1) * (on ? 1.85 : 1.62), 6, dt);
      p.position.y = damp(p.position.y, (i < 2 ? 1 : -1) * (on ? 1.3 : 1.15), 6, dt);
      p.scale.setScalar(damp(p.scale.x, on ? 1.06 : 0.95, 6, dt));
    });
    if (nodes.Pie && !prefersStill()) nodes.Pie.rotation.z -= dt * (active === 2 ? 0.9 : 0.15);
  });
  return <primitive object={scene} {...handlers} />;
}
export function ProjectsDashboard(props: PickProps) {
  return (
    <SceneCanvas poster="/projects-dashboard-poster.webp" half={[4.2, 3.2]} view={[-4.5, 2.6, 13]} floor={-2.9}
      label="Four dashboard panels: a bar chart, a trend line, a donut chart and a heatmap">
      <Tilt y={0.3}><Wall {...props} /></Tilt>
    </SceneCanvas>
  );
}

/* Process: raw cubes fall in, tidy bars ride out. Hover to speed up, click for a surge. */
const FX = -2.1;
const lerp = THREE.MathUtils.lerp;

function Funnel({ palette }: SceneProps) {
  const { scene, nodes, materials } = useModel("/process-funnel.glb", palette);
  const over = useHover();
  const time = useRef(0);
  const speed = useRef(1);
  const items = useMemo(() => Object.keys(nodes).filter((n) => n.startsWith("Item_")).map((n) => {
    const i = Number(n.slice(5));
    const mesh = nodes[n].children[0] as THREE.Mesh;
    return { node: nodes[n], mesh, raw: mesh.material, i, a: i * 2.4, r: 0.35 + (i % 4) * 0.2 };
  }), [nodes]);
  const loose = useMemo(() => Object.keys(nodes).filter((n) => n.startsWith("Loose_"))
    .map((n) => ({ node: nodes[n], y: nodes[n].position.y })), [nodes]);

  useFrame(({ clock }, dt) => {
    const still = prefersStill();
    speed.current = damp(speed.current, over.current ? 2.4 : 1, 2.5, dt);
    if (!still) time.current += dt * speed.current * 0.055;
    for (const { node, mesh, raw, i, a, r } of items) {
      const p = (i / items.length + time.current + 0.02) % 1;
      if (p < 0.38) {
        const u = p / 0.38, k = 1 - u;
        node.position.set(FX + Math.cos(a) * r * k, lerp(4.3, 1.4, Math.pow(u, 1.3)), Math.sin(a) * r * k);
        node.rotation.set(a + u * 5, a * 2 + u * 4, u * 3);
        node.scale.setScalar(THREE.MathUtils.smoothstep(u, 0, 0.2) * lerp(1, 0.85, u));
        mesh.material = raw;
      } else {
        const v = Math.max(0, (p - 0.46) / 0.54);
        const fall = Math.min(1, (p - 0.38) / 0.08);
        const h = 1 + v * 3.6;
        const s = 1 - THREE.MathUtils.smoothstep(v, 0.93, 1);
        node.rotation.set(0, 0, 0);
        node.scale.set(0.95 * s, 0.95 * h * s, 0.95 * s);
        node.position.set(lerp(FX + 0.15, 3.45, v), lerp(1.4, 0.56 + 0.19 * h * s, fall * fall), 0);
        mesh.material = v > 0.8 ? materials.Accent : v > 0.42 ? materials.Bars_High : materials.Bars_Mid;
      }
    }
    if (!still) loose.forEach(({ node, y }, i) => {
      node.position.y = y + Math.sin(clock.elapsedTime * 1.1 + i) * 0.1;
      node.rotation.y += dt * 0.25 * speed.current;
    });
  });
  return <primitive object={scene} onClick={() => { speed.current = 9; }} />;
}
export function ProcessFunnel({ palette }: SceneProps) {
  return (
    <SceneCanvas poster="/process-funnel-poster.webp" center={[-0.1, 1.95, 0]} half={[4.6, 3.4]} view={[-3.5, 4.4, 13]} floor={-0.8}
      label="Messy data cubes dropping through a funnel and leaving on a belt as neat, rising bars">
      <Tilt><Funnel palette={palette} /></Tilt>
    </SceneCanvas>
  );
}

/* Contact: the envelope opens on hover or tap, or when open is true */
function Envelope({ palette, open }: SceneProps & { open?: boolean }) {
  const { scene, nodes } = useModel("/contact-envelope.glb", palette);
  const over = useHover();
  const tapped = useRef(false);
  const amount = useRef(0);
  const loose = useMemo(() => Object.keys(nodes).filter((n) => n.startsWith("Loose_"))
    .map((n) => ({ node: nodes[n], y: nodes[n].position.y })), [nodes]);
  useFrame(({ clock }, dt) => {
    const still = prefersStill();
    const want = still || open || over.current || tapped.current ? 1 : 0;
    const k = (amount.current = still ? 1 : damp(amount.current, want, 3.2, dt));
    const flap = THREE.MathUtils.smoothstep(k, 0, 0.55);
    const rise = THREE.MathUtils.smoothstep(k, 0.4, 1);
    nodes.Flap.rotation.x = -3.4 * flap;
    nodes.Flap.position.z = lerp(0.29, -0.2, flap);
    nodes.Letter.position.y = lerp(-0.1, 1.25, rise);
    if (still) return;
    nodes.Envelope.position.y = Math.sin(clock.elapsedTime * 1.1) * 0.07 - rise * 0.35;
    loose.forEach(({ node, y }, i) => {
      node.position.y = y + Math.sin(clock.elapsedTime + i * 1.3) * 0.12;
      node.rotation.x += dt * 0.2;
      node.rotation.y += dt * 0.3;
    });
  });
  return <primitive object={scene} onClick={() => { tapped.current = !tapped.current; }} />;
}
export function ContactEnvelope({ palette, open }: SceneProps & { open?: boolean }) {
  return (
    <SceneCanvas poster="/contact-envelope-poster.webp" center={[0, 0.45, 0]} half={[3.7, 2.9]} view={[4, 2.2, 13]} floor={-2.2}
      label="An envelope opening to reveal a letter with a chart on it">
      <Tilt y={0.35}><Envelope palette={palette} open={open} /></Tilt>
    </SceneCanvas>
  );
}
