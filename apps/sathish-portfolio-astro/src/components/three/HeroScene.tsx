// HeroScene — full-screen immersive backdrop: plasma sphere, orbit rings, bloom
import { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';

// ── Central plasma sphere ───────────────────────────────────────────────────
function PlasmaSphere() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.16;
    ref.current.rotation.x = Math.sin(t * 0.1) * 0.12;
  });
  return (
    <Float speed={1.0} floatIntensity={0.7} rotationIntensity={0.25}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.7, 6]} />
        <MeshDistortMaterial
          color="#22c55e"
          distort={0.42}
          speed={2.0}
          metalness={0.05}
          roughness={0.0}
          emissive="#15803d"
          emissiveIntensity={1.0}
          transparent
          opacity={0.9}
        />
      </mesh>
    </Float>
  );
}

// ── Wireframe outer cage ────────────────────────────────────────────────────
function OuterCage() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.07;
    ref.current.rotation.z = t * 0.04;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[2.4, 1]} />
      <meshStandardMaterial
        color="#22c55e"
        wireframe
        transparent
        opacity={0.1}
        emissive="#22c55e"
        emissiveIntensity={0.5}
      />
    </mesh>
  );
}

// ── Orbit ring ──────────────────────────────────────────────────────────────
function OrbitRing({
  radius, tube, tiltX, tiltZ, speed, color,
}: {
  radius: number; tube: number; tiltX: number; tiltZ: number; speed: number; color: string;
}) {
  const g = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => { g.current.rotation.y = clock.getElapsedTime() * speed; });
  return (
    <group ref={g} rotation={[tiltX, 0, tiltZ]}>
      <mesh>
        <torusGeometry args={[radius, tube, 8, 128]} />
        <meshStandardMaterial
          color={color} emissive={color} emissiveIntensity={1.5}
          metalness={0.9} roughness={0.0} transparent opacity={0.9}
        />
      </mesh>
    </group>
  );
}

// ── Orbital bead ────────────────────────────────────────────────────────────
function OrbBead({
  r, tX, tZ, spd, ang, color, size = 0.08,
}: {
  r: number; tX: number; tZ: number; spd: number; ang: number; color: string; size?: number;
}) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * spd + ang;
    ref.current.position.x = Math.cos(t) * r;
    ref.current.position.z = Math.sin(t) * r;
  });
  return (
    <group rotation={[tX, 0, tZ]}>
      <mesh ref={ref}>
        <sphereGeometry args={[size, 12, 12]} />
        <meshStandardMaterial
          color={color} emissive={color} emissiveIntensity={3.0}
          metalness={0} roughness={0}
        />
      </mesh>
    </group>
  );
}

// ── Floating orb ────────────────────────────────────────────────────────────
function FloatOrb({ pos, color, spd }: {
  pos: [number, number, number]; color: string; spd: number;
}) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ref.current.position.y = pos[1] + Math.sin(t * spd + pos[0]) * 0.4;
    ref.current.rotation.y = t * 1.5;
  });
  return (
    <mesh ref={ref} position={pos}>
      <octahedronGeometry args={[0.14, 0]} />
      <meshStandardMaterial
        color={color} emissive={color} emissiveIntensity={2.5}
        metalness={0.8} roughness={0}
      />
    </mesh>
  );
}

// ── Mouse-reactive camera rig ───────────────────────────────────────────────
function CameraRig() {
  const { camera } = useThree();
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      target.current = {
        x: (e.clientX / window.innerWidth  - 0.5) * 2.2,
        y: -(e.clientY / window.innerHeight - 0.5) * 1.4,
      };
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);
  useFrame(() => {
    camera.position.x += (target.current.x - camera.position.x) * 0.025;
    camera.position.y += (target.current.y - camera.position.y) * 0.025;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

// ── Scene ───────────────────────────────────────────────────────────────────
function Scene() {
  // Offset the entire scene right so the sphere sits center-right
  // while hero text occupies the left panel
  const groupRef = useRef<THREE.Group>(null!);

  const rings = [
    { radius: 2.5,  tube: 0.018, tiltX: Math.PI / 4,   tiltZ: 0.2,  speed: 0.26, color: '#22c55e' },
    { radius: 3.0,  tube: 0.014, tiltX: -Math.PI / 6,  tiltZ: 0.9,  speed: -0.19, color: '#06b6d4' },
    { radius: 3.5,  tube: 0.011, tiltX: Math.PI / 2.5, tiltZ: -0.4, speed: 0.13, color: '#8b5cf6' },
  ];

  const beads = [
    { r: 2.5, tX: Math.PI/4,   tZ: 0.2,  spd: 0.26,  ang: 0,          color: '#4ade80', size: 0.11 },
    { r: 2.5, tX: Math.PI/4,   tZ: 0.2,  spd: 0.26,  ang: Math.PI,    color: '#4ade80', size: 0.08 },
    { r: 3.0, tX: -Math.PI/6,  tZ: 0.9,  spd: -0.19, ang: 1.0,        color: '#22d3ee', size: 0.1 },
    { r: 3.0, tX: -Math.PI/6,  tZ: 0.9,  spd: -0.19, ang: 3.5,        color: '#22d3ee', size: 0.07 },
    { r: 3.5, tX: Math.PI/2.5, tZ: -0.4, spd: 0.13,  ang: 2.0,        color: '#a78bfa', size: 0.09 },
  ];

  const orbs: Array<{ pos: [number, number, number]; color: string; spd: number }> = [
    { pos: [4.0,  -1.5, 1.0],   color: '#22c55e', spd: 0.65 },
    { pos: [-3.5,  1.8, -0.5],  color: '#06b6d4', spd: 0.85 },
    { pos: [2.0,  -3.2, -1.2],  color: '#8b5cf6', spd: 0.55 },
    { pos: [-2.5, -2.5,  1.5],  color: '#f59e0b', spd: 1.0  },
    { pos: [5.0,   2.0, -1.0],  color: '#06b6d4', spd: 0.72 },
  ];

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.12} />
      <pointLight position={[6,  6,  5]}  intensity={4.0} color="#22c55e" />
      <pointLight position={[-5, -4, -4]} intensity={2.5} color="#06b6d4" />
      <pointLight position={[2,  -6,  3]} intensity={1.6} color="#8b5cf6" />
      <pointLight position={[-4,  5, -2]} intensity={1.4} color="#f59e0b" />

      {/* Scene group — offset right for text-on-left hero layout */}
      <group ref={groupRef} position={[1.5, 0, 0]}>
        <PlasmaSphere />
        <OuterCage />
        {rings.map((r, i) => <OrbitRing key={i} {...r} />)}
        {beads.map((b, i) => <OrbBead key={i} {...b} />)}
        {orbs.map((o, i) => <FloatOrb key={i} pos={o.pos} color={o.color} spd={o.spd} />)}
      </group>

      {/* Sparkles */}
      <Sparkles count={200} scale={18} size={2.4} speed={0.28} opacity={0.8}  color="#22c55e" />
      <Sparkles count={70}  scale={12} size={1.6} speed={0.5}  opacity={0.5}  color="#06b6d4" />
      <Sparkles count={40}  scale={10} size={1.2} speed={0.4}  opacity={0.4}  color="#8b5cf6" />

      {/* Post-processing */}
      <EffectComposer multisampling={0}>
        <Bloom
          intensity={2.0}
          luminanceThreshold={0.12}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={[0.0004, 0.0004] as any}
          radialModulation={false}
          modulationOffset={0}
        />
      </EffectComposer>
    </>
  );
}

// ── Canvas root ─────────────────────────────────────────────────────────────
export default function HeroScene() {
  return (
    <Canvas
      style={{ width: '100%', height: '100%' }}
      camera={{ position: [0, 0, 7.5], fov: 55 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.25,
      }}
      dpr={[1, 2]}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
      <CameraRig />
    </Canvas>
  );
}
