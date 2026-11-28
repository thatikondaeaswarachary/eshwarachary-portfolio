"use client";

// ThreeScene.tsx — Three.js / React Three Fiber 3D hero globe
// All Math.random() calls are intentionally at module-level (outside hooks/render)
// to satisfy react-hooks/purity. Camera mutation in useFrame is a standard R3F pattern.

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

// ─── Pre-computed random data (module-level, never re-computed) ───────────────
const PARTICLE_COUNT = 350;

function makeParticleData(count: number) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 4 + (i / count) * 6; // deterministic gradient spread
    const theta = (i / count) * Math.PI * 2 * 7.3; // golden-angle spread
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count); // even sphere distribution
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
    const brightness = 0.4 + (i % 10) / 10 * 0.6;
    colors[i * 3] = brightness;
    colors[i * 3 + 1] = brightness;
    colors[i * 3 + 2] = brightness;
  }
  return { positions, colors };
}

const PARTICLE_DATA = makeParticleData(PARTICLE_COUNT);

const ORBITAL_PHASES = [0, 1.4, 2.9, 4.1, 5.5, 2.0]; // deterministic floats

const SKILL_NODES: { label: string; pos: [number, number, number]; phase: number }[] = [
  { label: "AI / ML",  pos: [2.4,  0.8,  0.5], phase: ORBITAL_PHASES[0] },
  { label: "React",    pos: [-2.6, 0.5,  0.2], phase: ORBITAL_PHASES[1] },
  { label: "SQL",      pos: [1.0,  2.2,  1.0], phase: ORBITAL_PHASES[2] },
  { label: "Python",   pos: [-1.2, -2.0, 0.8], phase: ORBITAL_PHASES[3] },
  { label: "Android",  pos: [2.0,  -1.4, -0.5], phase: ORBITAL_PHASES[4] },
  { label: "Node.js",  pos: [-2.0, 1.4,  -0.6], phase: ORBITAL_PHASES[5] },
];

const CONNECTION_POSITIONS = new Float32Array(
  SKILL_NODES.flatMap((n) => [0, 0, 0, ...n.pos]),
);

// ─── Particle Field ────────────────────────────────────────────────────────────
function ParticleField() {
  const ref = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.04;
    ref.current.rotation.x += delta * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[PARTICLE_DATA.positions, 3]} />
        <bufferAttribute attach="attributes-color"    args={[PARTICLE_DATA.colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} sizeAttenuation vertexColors transparent opacity={0.8} depthWrite={false} />
    </points>
  );
}

// ─── Orbital Ring ─────────────────────────────────────────────────────────────
function OrbitalRing({ radius, speed, tilt }: { radius: number; speed: number; tilt: number }) {
  const orbRef = useRef<THREE.Mesh>(null);

  const ringPoints = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      pts.push(Math.cos(a) * radius, 0, Math.sin(a) * radius);
    }
    return new Float32Array(pts);
  }, [radius]);

  useFrame(({ clock }) => {
    if (!orbRef.current) return;
    const t = clock.getElapsedTime() * speed;
    orbRef.current.position.set(Math.cos(t) * radius, 0, Math.sin(t) * radius);
  });

  return (
    <group rotation={[tilt, 0, 0]}>
      <line>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[ringPoints, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#313131" transparent opacity={0.6} />
      </line>
      <mesh ref={orbRef}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    </group>
  );
}

// ─── Central Core Sphere ──────────────────────────────────────────────────────
function CoreSphere() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.3;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.5}>
      <Sphere ref={ref} args={[1.1, 64, 64]}>
        <MeshDistortMaterial color="#1F1F1F" distort={0.25} speed={1.2} roughness={0.6} metalness={0.4} />
      </Sphere>
      <Sphere args={[1.15, 32, 32]}>
        <meshBasicMaterial color="#272727" transparent opacity={0.08} side={THREE.BackSide} />
      </Sphere>
    </Float>
  );
}

// ─── Floating Skill Nodes ─────────────────────────────────────────────────────
function SkillNode({ pos, phase }: { pos: [number, number, number]; phase: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = pos[1] + Math.sin(clock.getElapsedTime() * 0.8 + phase) * 0.12;
  });

  return (
    <mesh ref={ref} position={pos}>
      <octahedronGeometry args={[0.13, 0]} />
      <meshStandardMaterial color="#9B9B9B" roughness={0.3} metalness={0.7} emissive="#313131" emissiveIntensity={0.4} />
    </mesh>
  );
}

// ─── Connection Lines ─────────────────────────────────────────────────────────
function ConnectionLines() {
  const matRef = useRef<THREE.LineBasicMaterial>(null);

  useFrame(({ clock }) => {
    if (!matRef.current) return;
    matRef.current.opacity = 0.15 + Math.sin(clock.getElapsedTime() * 0.7) * 0.08;
  });

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[CONNECTION_POSITIONS, 3]} />
      </bufferGeometry>
      <lineBasicMaterial ref={matRef} color="#9B9B9B" transparent opacity={0.2} />
    </lineSegments>
  );
}

// ─── Camera Mouse Parallax ────────────────────────────────────────────────────
function CameraRig() {
  const get = useThree((s) => s.get);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 1.2;
      target.current.y = -(e.clientY / window.innerHeight - 0.5) * 0.8;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(() => {
    const cam = get().camera;
    cam.position.x += (target.current.x - cam.position.x) * 0.04;
    cam.position.y += (target.current.y - cam.position.y) * 0.04;
    cam.lookAt(0, 0, 0);
  });

  return null;
}

// ─── Scene Root ────────────────────────────────────────────────────────────────
function Scene() {
  return (
    <>
      <CameraRig />
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#FFFFFF" />
      <pointLight position={[-5, -3, -5]} intensity={0.3} color="#9B9B9B" />

      <CoreSphere />
      <ParticleField />
      <ConnectionLines />
      {SKILL_NODES.map((n) => (
        <SkillNode key={n.label} pos={n.pos} phase={n.phase} />
      ))}
      <OrbitalRing radius={1.9} speed={0.6}  tilt={Math.PI / 5}   />
      <OrbitalRing radius={2.6} speed={-0.35} tilt={Math.PI / 3.5} />
      <OrbitalRing radius={3.3} speed={0.22}  tilt={Math.PI / 7}   />
    </>
  );
}

// ─── Exported Component ───────────────────────────────────────────────────────
function ReducedMotionFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-48 h-48 rounded-full border border-[#272727] flex items-center justify-center">
        <div className="w-24 h-24 rounded-full bg-[#181818] border border-[#313131]" />
      </div>
    </div>
  );
}

export default function ThreeScene() {
  // Initialise from matchMedia synchronously on first render; listener handles future changes.
  const [prefersReduced, setPrefersReduced] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  if (prefersReduced) return <ReducedMotionFallback />;

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
      dpr={[1, 1.5]}
    >
      <Scene />
    </Canvas>
  );
}
