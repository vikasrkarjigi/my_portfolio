"use client";

import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useTheme } from "@/components/layout/theme-toggle";

/*
  "The Portfolio Case": an open lacquered case holding five project cards like files.
  Hover lifts a card out; click scrolls to that project. Card faces are drawn on a canvas
  in the site's own fonts and theme colors.
*/

export type CaseCard = { id: string; kicker: string; title: string; value: string; label: string; target: string };

type Palette = {
  body: string;
  trim: string;
  cardBg: string;
  cardInk: string;
  cardMuted: string;
  accent: string;
  teal: string;
  plateInk: string;
};

const PALETTES: Record<"dark" | "light", Palette> = {
  dark: { body: "#1a2c55", trim: "#e7b462", cardBg: "#101c38", cardInk: "#eef1f7", cardMuted: "#8f9ab1", accent: "#f2b663", teal: "#5ee6c8", plateInk: "#f2b663" },
  light: { body: "#f1e9da", trim: "#b07a2a", cardBg: "#fffdf8", cardInk: "#101a33", cardMuted: "#5a6378", accent: "#a35f0c", teal: "#0f766e", plateInk: "#a35f0c" },
};

const W = 512;
const H = 680;

function fontFamilies() {
  const css = getComputedStyle(document.documentElement);
  const sans = getComputedStyle(document.body).fontFamily;
  const serifVar = css.getPropertyValue("--font-cormorant").trim();
  const monoVar = css.getPropertyValue("--font-jetbrains").trim();
  return { sans, serif: serifVar || "Georgia, serif", mono: monoVar || "monospace" };
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function drawCard(card: CaseCard, p: Palette, index: number) {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d")!;
  const f = fontFamilies();

  roundRect(ctx, 0, 0, W, H, 36);
  ctx.fillStyle = p.cardBg;
  ctx.fill();
  // gold hairline
  roundRect(ctx, 3, 3, W - 6, H - 6, 34);
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, p.accent);
  g.addColorStop(0.45, "rgba(0,0,0,0)");
  g.addColorStop(0.7, "rgba(0,0,0,0)");
  g.addColorStop(1, p.accent);
  ctx.strokeStyle = g;
  ctx.lineWidth = 3;
  ctx.stroke();

  // header row: kicker and a teal status square
  ctx.fillStyle = p.cardMuted;
  ctx.font = `500 22px ${f.mono}`;
  ctx.fillText(card.kicker.toUpperCase(), 40, 66);
  ctx.fillStyle = p.teal;
  ctx.fillRect(W - 58, 50, 16, 16);

  // title
  ctx.fillStyle = p.cardInk;
  ctx.font = `600 58px ${f.serif}`;
  wrap(ctx, card.title, W - 80)
    .slice(0, 3)
    .forEach((l, i) => ctx.fillText(l, 40, 150 + i * 60));

  // big figure
  ctx.fillStyle = p.accent;
  ctx.font = `600 120px ${f.serif}`;
  ctx.fillText(card.value, 40, 470);
  ctx.fillStyle = p.cardMuted;
  ctx.font = `500 24px ${f.sans}`;
  wrap(ctx, card.label, W - 80)
    .slice(0, 2)
    .forEach((l, i) => ctx.fillText(l, 42, 512 + i * 32));

  // sparkline decoration
  ctx.strokeStyle = p.accent;
  ctx.globalAlpha = 0.65;
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= 12; i++) {
    const x = 40 + (i * (W - 80)) / 12;
    const y = 620 - Math.sin(i * 0.9 + index) * 14 - i * 3.2;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function drawPlate(p: Palette) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  const f = fontFamilies();
  ctx.fillStyle = p.plateInk;
  ctx.textAlign = "center";
  ctx.font = `600 120px ${f.serif}`;
  ctx.fillText("AI Portfolio", 512, 150);
  ctx.font = `500 30px ${f.mono}`;
  ctx.globalAlpha = 0.8;
  ctx.fillText("V I K A S   ·   K A R J I G I", 512, 215);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

const CARD_W = 0.98;
const CARD_H = CARD_W * (H / W);

function Card({
  card,
  tex,
  slot,
  total,
  hovered,
  onHover,
  still,
  body,
}: {
  card: CaseCard;
  tex: THREE.Texture | null;
  slot: number;
  total: number;
  hovered: boolean;
  onHover: (id: string | null) => void;
  still: boolean;
  body: string;
}) {
  const ref = useRef<THREE.Group>(null);
  const t = slot / (total - 1) - 0.5; // -0.5..0.5
  const base = useMemo(
    () => ({
      x: t * 3.05,
      y: 0.6 + (slot % 2 === 0 ? 0.14 : 0),
      z: -0.3 + (slot % 2) * 0.32,
      ry: -t * 0.28,
      rz: -t * 0.05,
    }),
    [t, slot],
  );
  useFrame((state) => {
    const g = ref.current;
    if (!g) return;
    const lift = hovered ? 0.55 : 0;
    const bob = still ? 0 : Math.sin(state.clock.elapsedTime * 0.8 + slot) * 0.02;
    g.position.y = THREE.MathUtils.lerp(g.position.y, base.y + lift + bob, 0.12);
    g.position.z = THREE.MathUtils.lerp(g.position.z, base.z + (hovered ? 0.35 : 0), 0.12);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, hovered ? 0 : -0.12, 0.12);
  });
  return (
    <group
      ref={ref}
      position={[base.x, base.y, base.z]}
      rotation={[-0.12, base.ry, base.rz]}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(card.id);
      }}
      onPointerOut={() => onHover(null)}
      onClick={(e) => {
        e.stopPropagation();
        document.getElementById(card.target)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      <RoundedBox args={[CARD_W, CARD_H, 0.03]} radius={0.06} smoothness={4}>
        <meshPhysicalMaterial color={body} roughness={0.35} metalness={0.2} clearcoat={0.8} />
      </RoundedBox>
      {tex && (
        <mesh position={[0, 0, 0.017]}>
          <planeGeometry args={[CARD_W * 0.985, CARD_H * 0.985]} />
          <meshStandardMaterial map={tex} roughness={0.45} metalness={0.05} transparent />
        </mesh>
      )}
    </group>
  );
}

function Case({ p, plate, light }: { p: Palette; plate: THREE.Texture | null; light: boolean }) {
  const BW = 3.7; // width
  const BD = 1.7; // depth
  const BH = 0.95; // back and side height
  const FH = 0.78; // front height
  const T = 0.06; // wall thickness
  // Dark: glossy sapphire lacquer with mirror gold. Light: satin ivory with soft bronze, which reads cleaner on paper.
  const lacquer = light ? (
    <meshPhysicalMaterial color={p.body} roughness={0.5} metalness={0.02} clearcoat={0.6} clearcoatRoughness={0.3} sheen={0.4} sheenColor="#e9d9bb" />
  ) : (
    <meshPhysicalMaterial color={p.body} roughness={0.28} metalness={0.35} clearcoat={1} clearcoatRoughness={0.12} />
  );
  const gold = light ? (
    <meshStandardMaterial color={p.trim} roughness={0.35} metalness={0.55} emissive={p.trim} emissiveIntensity={0.15} />
  ) : (
    <meshPhysicalMaterial color={p.trim} roughness={0.22} metalness={1} clearcoat={0.6} />
  );
  return (
    <group position={[0, -0.25, 0]}>
      {/* floor */}
      <RoundedBox args={[BW, T, BD]} radius={0.02} position={[0, 0, 0]}>
        {lacquer}
      </RoundedBox>
      {/* back */}
      <RoundedBox args={[BW, BH, T]} radius={0.02} position={[0, BH / 2, -BD / 2]}>
        {lacquer}
      </RoundedBox>
      {/* sides */}
      <RoundedBox args={[T, BH, BD]} radius={0.02} position={[-BW / 2, BH / 2, 0]}>
        {lacquer}
      </RoundedBox>
      <RoundedBox args={[T, BH, BD]} radius={0.02} position={[BW / 2, BH / 2, 0]}>
        {lacquer}
      </RoundedBox>
      {/* front, lower so the cards show */}
      <RoundedBox args={[BW, FH, T]} radius={0.02} position={[0, FH / 2, BD / 2]}>
        {lacquer}
      </RoundedBox>
      {/* gold rim along the front and sides */}
      <mesh position={[0, FH + 0.008, BD / 2]}>
        <boxGeometry args={[BW + 0.01, 0.018, T + 0.012]} />
        {gold}
      </mesh>
      <mesh position={[-BW / 2, BH + 0.008, 0]}>
        <boxGeometry args={[T + 0.012, 0.018, BD]} />
        {gold}
      </mesh>
      <mesh position={[BW / 2, BH + 0.008, 0]}>
        <boxGeometry args={[T + 0.012, 0.018, BD]} />
        {gold}
      </mesh>
      {/* front plate */}
      {plate && (
        <mesh position={[0, FH * 0.48, BD / 2 + T / 2 + 0.002]}>
          <planeGeometry args={[2.4, 0.6]} />
          <meshStandardMaterial map={plate} transparent roughness={0.3} metalness={0.6} />
        </mesh>
      )}
    </group>
  );
}

function Rig({ children, still }: { children: React.ReactNode; still: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!g.current) return;
    const sway = still ? 0 : Math.sin(state.clock.elapsedTime * 0.25) * 0.05;
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, -0.42 + state.pointer.x * 0.22 + sway, 0.05);
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, 0.06 - state.pointer.y * 0.06, 0.05);
  });
  return (
    <group ref={g} rotation={[0.06, -0.42, 0]}>
      {children}
    </group>
  );
}

function Shadow({ dark }: { dark: boolean }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.29, 0]}>
      <circleGeometry args={[2.3, 64]} />
      <meshBasicMaterial color={dark ? "#000000" : "#6b5a3e"} transparent opacity={dark ? 0.45 : 0.12} />
    </mesh>
  );
}

function Fallback() {
  return (
    <div className="grid h-full w-full place-items-center">
      <div className="h-40 w-64 rounded-2xl border border-ember/40 bg-gradient-to-b from-ember/15 to-transparent" />
    </div>
  );
}

export default function PortfolioCase({ cards }: { cards: CaseCard[] }) {
  const theme = useTheme();
  const p = PALETTES[theme];
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [still, setStill] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [textures, setTextures] = useState<{ cards: THREE.Texture[]; plate: THREE.Texture } | null>(null);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "120px" });
    if (wrapRef.current) io.observe(wrapRef.current);
    return () => io.disconnect();
  }, []);

  // Draw card faces once the web fonts are ready, and again whenever the theme changes.
  useEffect(() => {
    let alive = true;
    let made: { cards: THREE.Texture[]; plate: THREE.Texture } | null = null;
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (!alive) return;
      made = { cards: cards.map((c, i) => drawCard(c, p, i)), plate: drawPlate(p) };
      setTextures(made);
    });
    return () => {
      alive = false;
      made?.cards.forEach((t) => t.dispose());
      made?.plate.dispose();
    };
  }, [cards, p]);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  return (
    <div ref={wrapRef} className="h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 1.9, 7.9], fov: 31 }}
        onCreated={({ camera }) => camera.lookAt(0, 0.5, 0)}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={visible ? (still ? "demand" : "always") : "never"}
        fallback={<Fallback />}
        style={{ touchAction: "pan-y" }}
      >
        <ambientLight intensity={theme === "dark" ? 0.35 : 0.75} />
        <directionalLight position={[3, 5, 4]} intensity={theme === "dark" ? 1.4 : 1.1} color="#fff1dc" />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={2.4} color="#fff3dc" position={[0, 5, -3]} scale={[10, 2, 1]} />
          <Lightformer form="rect" intensity={1.4} color="#bcd2ff" position={[-5, 2, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
          <Lightformer form="rect" intensity={1.1} color="#9ff3df" position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
        </Environment>

        <Rig still={still}>
          <group scale={0.84} position={[0, 0.05, 0]}>
          <Shadow dark={theme === "dark"} />
          <Case p={p} plate={textures?.plate ?? null} light={theme === "light"} />
          {cards.map((c, i) => (
            <Card
              key={c.id}
              card={c}
              tex={textures?.cards[i] ?? null}
              slot={i}
              total={cards.length}
              hovered={hovered === c.id}
              onHover={setHovered}
              still={still}
              body={p.cardBg}
            />
          ))}
          </group>
        </Rig>
      </Canvas>
    </div>
  );
}
