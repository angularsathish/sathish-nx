// Phase 3: 3D orbital skill visualization with bloom glow
import { useRef, useState, Suspense, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Float } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

const SKILLS = [
  // Ring 0 — innermost
  { name: 'React',      level: 95, color: '#61DAFB', ring: 0, offset: 0 },
  { name: 'TypeScript', level: 90, color: '#3B82F6', ring: 0, offset: 2.1 },
  { name: 'Next.js',    level: 85, color: '#e2e8f0', ring: 0, offset: 4.2 },
  // Ring 1 — middle
  { name: 'Node.js',    level: 88, color: '#68A063', ring: 1, offset: 0.5 },
  { name: 'Python',     level: 80, color: '#60a5fa', ring: 1, offset: 1.8 },
  { name: 'GraphQL',    level: 75, color: '#E10098', ring: 1, offset: 3.2 },
  { name: 'MongoDB',    level: 78, color: '#4ade80', ring: 1, offset: 4.6 },
  // Ring 2 — outermost
  { name: 'Docker',     level: 78, color: '#2496ED', ring: 2, offset: 0 },
  { name: 'AWS',        level: 75, color: '#fb923c', ring: 2, offset: 1.6 },
  { name: 'Tailwind',   level: 92, color: '#38BDF8', ring: 2, offset: 3.2 },
  { name: 'PostgreSQL', level: 82, color: '#a78bfa', ring: 2, offset: 4.8 },
] as const;

const RINGS = [
  { radius: 2.1, speed: 0.44, tiltX: 0.35, tiltZ: 0.1  },
  { radius: 3.3, speed: 0.28, tiltX: 0.8,  tiltZ: -0.3 },
  { radius: 4.3, speed: 0.18, tiltX: 1.2,  tiltZ: 0.5  },
];

function CentralNode() {
  const outerRef = useRef<THREE.Mesh>(null!);
  const innerRef = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    outerRef.current.rotation.y = t * 0.5;
    outerRef.current.rotation.x = t * 0.25;
    innerRef.current.rotation.y = -t * 0.8;
    innerRef.current.rotation.z = t * 0.4;
  });

  return (
    <Float speed={1.5} floatIntensity={0.5}>
      <group>
        {/* Outer wireframe cage */}
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[0.85, 1]} />
          <meshStandardMaterial
            color="#22c55e"
            emissive="#22c55e"
            emissiveIntensity={1.2}
            wireframe
            transparent
            opacity={0.75}
          />
        </mesh>
        {/* Inner solid sphere */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.42, 2]} />
          <meshStandardMaterial
            color="#4ade80"
            emissive="#4ade80"
            emissiveIntensity={2.5}
            metalness={0}
            roughness={0}
          />
        </mesh>
      </group>
    </Float>
  );
}

function RingTrack({ radius, tiltX, tiltZ }: { radius: number; tiltX: number; tiltZ: number }) {
  return (
    <mesh rotation={[tiltX, 0, tiltZ]}>
      <torusGeometry args={[radius, 0.008, 8, 120]} />
      <meshStandardMaterial
        color="#22c55e"
        emissive="#22c55e"
        emissiveIntensity={0.6}
        transparent
        opacity={0.25}
      />
    </mesh>
  );
}

type SkillEntry = (typeof SKILLS)[number];

function SkillNode({ skill }: { skill: SkillEntry }) {
  const ref = useRef<THREE.Group>(null!);
  const [hovered, setHovered] = useState(false);
  const ring = RINGS[skill.ring];

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * ring.speed + skill.offset;
    const x = Math.cos(t) * ring.radius;
    const ySin = Math.sin(t) * ring.radius;
    ref.current.position.x = x;
    ref.current.position.y = ySin * Math.sin(ring.tiltX);
    ref.current.position.z = ySin * Math.cos(ring.tiltX);
  });

  return (
    <group ref={ref}>
      <mesh
        scale={hovered ? 1.7 : 1}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={hovered ? 3.0 : 1.2}
          metalness={0}
          roughness={0}
        />
      </mesh>
      <Html
        center
        distanceFactor={10}
        zIndexRange={[1, 20]}
        style={{ pointerEvents: 'none' }}
      >
        <div
          style={{
            background: hovered ? skill.color : 'rgba(5,5,15,0.88)',
            color: hovered ? '#000' : skill.color,
            border: `1px solid ${skill.color}66`,
            borderRadius: 6,
            padding: '3px 9px',
            fontSize: 11,
            fontFamily: 'Fira Code, monospace',
            whiteSpace: 'nowrap',
            fontWeight: 700,
            transition: 'all 0.2s',
            boxShadow: hovered ? `0 0 12px ${skill.color}88` : 'none',
          }}
        >
          {skill.name}
          {hovered && (
            <span style={{ marginLeft: 6, opacity: 0.75 }}>{skill.level}%</span>
          )}
        </div>
      </Html>
    </group>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null!);
  const mouse = useRef([0, 0]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = [
        (e.clientX / window.innerWidth  - 0.5) * 2,
        -(e.clientY / window.innerHeight - 0.5) * 2,
      ];
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.06;
    groupRef.current.rotation.x +=
      (mouse.current[1] * 0.08 - groupRef.current.rotation.x) * 0.025;
  });

  return (
    <>
      <ambientLight intensity={0.12} />
      <pointLight position={[7, 7, 7]}   intensity={2.5} color="#22c55e" />
      <pointLight position={[-7, -7, -7]} intensity={1.5} color="#06b6d4" />
      <pointLight position={[0, 8, 0]}   intensity={1.0} color="#8b5cf6" />

      <group ref={groupRef}>
        <CentralNode />
        {RINGS.map((r, i) => (
          <RingTrack key={i} radius={r.radius} tiltX={r.tiltX} tiltZ={r.tiltZ} />
        ))}
        {SKILLS.map((skill) => (
          <SkillNode key={skill.name} skill={skill} />
        ))}
      </group>

      <EffectComposer multisampling={0}>
        <Bloom
          intensity={1.6}
          luminanceThreshold={0.1}
          luminanceSmoothing={0.85}
          mipmapBlur
        />
      </EffectComposer>
    </>
  );
}

export default function SkillOrbit() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 52 }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
      dpr={[1, 2]}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
