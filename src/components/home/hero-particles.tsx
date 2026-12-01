"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";

/*
 * 3D layer of the hero: champagne-gold pollen motes drifting upward through the
 * scene, with camera depth that follows the mouse. Loaded client-side only
 * (see hero-section.tsx) and paused whenever the hero is off screen.
 */

/** Brand gold (#C1A16B) lifted so it glows against dark imagery. */
const MOTE_COLOR = "#E7D3A6";
const FIELD = { width: 14, height: 9, depth: 8 };

type Pointer = { x: number; y: number };

/** Small deterministic PRNG (mulberry32), so rendering stays pure and repeatable. */
function createRandom(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createMotes(count: number) {
  const random = createRandom(20_241_124);
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (random() - 0.5) * FIELD.width;
    positions[i * 3 + 1] = (random() - 0.5) * FIELD.height;
    positions[i * 3 + 2] = (random() - 0.5) * FIELD.depth;
    seeds[i] = random() * Math.PI * 2;
  }
  return { positions, seeds };
}

/** Soft round sprite so each mote reads as a glowing dot, not a square. */
function useDotTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, "rgba(255,255,255,1)");
      gradient.addColorStop(0.35, "rgba(255,255,255,0.55)");
      gradient.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
    }
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function Motes({ count, pointer }: { count: number; pointer: RefObject<Pointer> }) {
  const points = useRef<THREE.Points>(null);
  const texture = useDotTexture();
  const { positions, seeds } = useMemo(() => createMotes(count), [count]);

  useFrame((state, delta) => {
    const pts = points.current;
    if (!pts) return;

    const attribute = pts.geometry.getAttribute("position") as THREE.BufferAttribute;
    const array = attribute.array as Float32Array;
    const time = state.clock.elapsedTime;
    const top = FIELD.height / 2;

    for (let i = 0; i < count; i++) {
      const seed = seeds[i];
      const x = i * 3;
      const y = x + 1;
      array[y] += delta * (0.08 + (seed % 1) * 0.12); // rise
      array[x] += Math.sin(time * 0.3 + seed) * delta * 0.06; // sway
      if (array[y] > top) array[y] = -top; // recycle at the bottom
    }
    attribute.needsUpdate = true;

    // Ease the camera toward the pointer for parallax depth.
    const { x, y } = pointer.current;
    const camera = state.camera;
    camera.position.x += (x * 0.6 - camera.position.x) * 0.03;
    camera.position.y += (y * 0.35 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
    pts.rotation.y += delta * 0.01;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        map={texture}
        color={MOTE_COLOR}
        transparent
        opacity={0.75}
        depthWrite={false}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

type HeroParticlesProps = {
  /** Pause rendering (e.g. when the hero is scrolled out of view). */
  active: boolean;
};

export default function HeroParticles({ active }: HeroParticlesProps) {
  const pointer = useRef<Pointer>({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Fewer motes on small screens to keep phones cool.
  const count = useMemo(() => (window.matchMedia("(min-width: 48rem)").matches ? 240 : 110), []);

  return (
    <Canvas
      aria-hidden="true"
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 55 }}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      style={{ pointerEvents: "none" }}
    >
      <Motes count={count} pointer={pointer} />
    </Canvas>
  );
}
