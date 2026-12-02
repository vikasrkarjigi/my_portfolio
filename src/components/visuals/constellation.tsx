"use client";

import { Environment, Html, Lightformer, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useTheme } from "@/components/layout/theme-toggle";

/*
  "Agent constellation": five glass orbs (the things I build) orbit a faceted champagne core
  (production). Follows the pointer, drags to rotate on desktop, shows labels on hover.
*/

type Node = { label: string; radius: number; speed: number; tilt: [number, number, number]; phase: number; size: number };

const NODES: Node[] = [
  { label: "Agents", radius: 1.75, speed: 0.32, tilt: [0.35, 0, 0.15], phase: 0, size: 0.24 },
  { label: "RAG", radius: 2.2, speed: 0.22, tilt: [-0.3, 0, -0.3], phase: 1.3, size: 0.2 },
  { label: "Evals", radius: 1.5, speed: 0.42, tilt: [0.95, 0, 0.4], phase: 2.6, size: 0.17 },
  { label: "Inference", radius: 2.5, speed: 0.17, tilt: [-0.6, 0, 0.65], phase: 3.9, size: 0.22 },
  { label: "Guardrails", radius: 1.98, speed: 0.27, tilt: [0.12, 0, -0.85], phase: 5.1, size: 0.19 },
];

const PALETTE = {
  dark: { gold: "#d8bc8c", ring: "#d8bc8c", dust: "#e9d6b0", glassTint: "#f3e2bf" },
  light: { gold: "#a9844b", ring: "#93703c", dust: "#93703c", glassTint: "#ffffff" },
};

function Core({ gold, still }: { gold: string; still: boolean }) {
  const solid = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (still) return;
    if (solid.current) {
      solid.current.rotation.y += dt * 0.25;
      solid.current.rotation.x += dt * 0.08;
    }
    if (wire.current) wire.current.rotation.y -= dt * 0.12;
  });
  return (
    <group>
      <mesh ref={solid}>
        <icosahedronGeometry args={[0.72, 0]} />
        <meshPhysicalMaterial color={gold} metalness={1} roughness={0.22} clearcoat={1} clearcoatRoughness={0.15} flatShading />
      </mesh>
      <mesh ref={wire}>
        <icosahedronGeometry args={[1.02, 1]} />
        <meshBasicMaterial color={gold} wireframe transparent opacity={0.16} />
      </mesh>
    </group>
  );
}

function Orbit({ node, ring, tint, pearl, still, hovered, onHover }: {
  node: Node;
  pearl: boolean;
  ring: string;
  tint: string;
  still: boolean;
  hovered: boolean;
  onHover: (label: string | null) => void;
}) {
  const orb = useRef<THREE.Mesh>(null);
  const t = useRef(node.phase);
  useFrame((_, dt) => {
    if (!still) t.current += dt * node.speed * (hovered ? 0.25 : 1);
    const o = orb.current;
    if (!o) return;
    o.position.set(Math.cos(t.current) * node.radius, 0, Math.sin(t.current) * node.radius);
    const s = THREE.MathUtils.lerp(o.scale.x, hovered ? 1.35 : 1, 0.15);
    o.scale.setScalar(s);
  });
  return (
    <group rotation={node.tilt}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[node.radius, 0.0035, 8, 160]} />
        <meshBasicMaterial color={ring} transparent opacity={hovered ? 0.7 : 0.22} />
      </mesh>
      <mesh
        ref={orb}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(node.label);
        }}
        onPointerOut={() => onHover(null)}
      >
        <sphereGeometry args={[node.size, 48, 48]} />
        {pearl ? (
          // On the light theme glass has nothing dark to refract, so the orbs become pearls.
          <meshPhysicalMaterial color="#efe4cf" metalness={0.15} roughness={0.18} clearcoat={1} clearcoatRoughness={0.08} iridescence={0.9} iridescenceIOR={1.35} sheen={1} sheenColor="#c9a468" />
        ) : (
          <meshPhysicalMaterial
            color={tint}
            transmission={1}
            thickness={0.6}
            roughness={0.04}
            ior={1.45}
            iridescence={0.7}
            iridescenceIOR={1.3}
            clearcoat={1}
            attenuationColor={tint}
            attenuationDistance={1.2}
          />
        )}
        {hovered && (
          <Html center distanceFactor={7} style={{ pointerEvents: "none" }} position={[0, node.size + 0.32, 0]}>
            <span className="rounded-full border border-line-strong bg-bg/85 px-3 py-1 font-mono text-[11px] whitespace-nowrap text-ink backdrop-blur">
              {node.label}
            </span>
          </Html>
        )}
      </mesh>
    </group>
  );
}

function Dust({ color, still }: { color: string; still: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const n = 420;
    const a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 3 + Math.random() * 2.4;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      a.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.7, r * Math.sin(ph) * Math.sin(th)], i * 3);
    }
    return a;
  }, []);
  useFrame((_, dt) => {
    if (!still && ref.current) ref.current.rotation.y += dt * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.018} sizeAttenuation transparent opacity={0.55} depthWrite={false} />
    </points>
  );
}

/** Gentle tilt toward the pointer, layered on top of any drag rotation. */
function Parallax({ children, still }: { children: React.ReactNode; still: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!g.current || still) return;
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, state.pointer.x * 0.35, 0.04);
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, -state.pointer.y * 0.2, 0.04);
  });
  return <group ref={g}>{children}</group>;
}

function Fallback() {
  return (
    <div className="grid h-full w-full place-items-center">
      <div className="size-40 rotate-45 rounded-[28%] border border-ember/50 bg-gradient-to-br from-ember/25 to-transparent" />
    </div>
  );
}

export default function Constellation() {
  const theme = useTheme();
  const colors = PALETTE[theme];
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [hovered, setHovered] = useState<string | null>(null);
  const [still, setStill] = useState(false);
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setFinePointer(window.matchMedia("(pointer: fine)").matches);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  return (
    <div ref={wrap} className="h-full w-full" aria-hidden>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.9, 6.4], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={visible ? (still ? "demand" : "always") : "never"}
        fallback={<Fallback />}
        style={{ touchAction: "pan-y" }}
      >
        <ambientLight intensity={theme === "dark" ? 0.25 : 0.6} />
        <directionalLight position={[4, 6, 3]} intensity={1.2} color="#fff4e0" />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={2.2} color="#fff1d6" position={[0, 4, -4]} scale={[8, 2, 1]} />
          <Lightformer form="rect" intensity={1.2} color="#cfd8ff" position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
          <Lightformer form="ring" intensity={1.6} color="#f3e2bf" position={[4, -1, 3]} scale={2.5} />
        </Environment>

        <Parallax still={still}>
          <Core gold={colors.gold} still={still} />
          {NODES.map((n) => (
            <Orbit
              key={n.label}
              node={n}
              ring={colors.ring}
              tint={colors.glassTint}
              pearl={theme === "light"}
              still={still}
              hovered={hovered === n.label}
              onHover={setHovered}
            />
          ))}
          <Dust color={colors.dust} still={still} />
        </Parallax>

        {finePointer && <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.5} minPolarAngle={Math.PI / 3} maxPolarAngle={(2 * Math.PI) / 3} />}
      </Canvas>
    </div>
  );
}
