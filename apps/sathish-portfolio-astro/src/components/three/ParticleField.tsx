// Phase 5: WebGL particle field — constellation network with connecting lines
import { useRef, useMemo, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 180;
const CONNECTION_DIST = 6.5;
const FIELD_W = 40;
const FIELD_H = 24;
const FIELD_D = 16;

function Network() {
  const pointsRef  = useRef<THREE.Points>(null!);
  const linesRef   = useRef<THREE.LineSegments>(null!);
  const mouse      = useRef([0, 0]);
  const groupRef   = useRef<THREE.Group>(null!);

  // Generate stable particle positions
  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const vel = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * FIELD_W;
      pos[i * 3 + 1] = (Math.random() - 0.5) * FIELD_H;
      pos[i * 3 + 2] = (Math.random() - 0.5) * FIELD_D;
      vel[i * 3]     = (Math.random() - 0.5) * 0.008;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.006;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.004;
    }
    return { positions: pos, velocities: vel };
  }, []);

  const pointsGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3));
    return geo;
  }, []);

  const lineGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    // Pre-allocate for max possible segments
    const maxSegs = PARTICLE_COUNT * PARTICLE_COUNT;
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(maxSegs * 6), 3));
    return geo;
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = [
        (e.clientX / window.innerWidth  - 0.5) * 2,
        -(e.clientY / window.innerHeight - 0.5) * 2,
      ];
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current || !linesRef.current || !groupRef.current) return;

    const t  = clock.getElapsedTime();
    const pp = pointsGeo.attributes.position.array as Float32Array;

    // Move particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const ix = i * 3;
      pp[ix]     += velocities[ix]     + Math.sin(t * 0.2 + i) * 0.001;
      pp[ix + 1] += velocities[ix + 1] + Math.cos(t * 0.15 + i * 0.5) * 0.0008;
      pp[ix + 2] += velocities[ix + 2];

      // Wrap around edges
      if (pp[ix]     >  FIELD_W / 2) pp[ix]     = -FIELD_W / 2;
      if (pp[ix]     < -FIELD_W / 2) pp[ix]     =  FIELD_W / 2;
      if (pp[ix + 1] >  FIELD_H / 2) pp[ix + 1] = -FIELD_H / 2;
      if (pp[ix + 1] < -FIELD_H / 2) pp[ix + 1] =  FIELD_H / 2;
      if (pp[ix + 2] >  FIELD_D / 2) pp[ix + 2] = -FIELD_D / 2;
      if (pp[ix + 2] < -FIELD_D / 2) pp[ix + 2] =  FIELD_D / 2;
    }
    pointsGeo.attributes.position.needsUpdate = true;

    // Build connection lines
    const la  = lineGeo.attributes.position.array as Float32Array;
    let   seg = 0;
    for (let a = 0; a < PARTICLE_COUNT; a++) {
      const ax = pp[a * 3], ay = pp[a * 3 + 1], az = pp[a * 3 + 2];
      for (let b = a + 1; b < PARTICLE_COUNT; b++) {
        const dx = ax - pp[b * 3];
        const dy = ay - pp[b * 3 + 1];
        const dz = az - pp[b * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < CONNECTION_DIST * CONNECTION_DIST) {
          const s = seg * 6;
          la[s]     = ax;  la[s + 1] = ay;  la[s + 2] = az;
          la[s + 3] = pp[b * 3]; la[s + 4] = pp[b * 3 + 1]; la[s + 5] = pp[b * 3 + 2];
          seg++;
        }
      }
    }
    lineGeo.setDrawRange(0, seg * 2);
    lineGeo.attributes.position.needsUpdate = true;

    // Mouse parallax
    groupRef.current.rotation.x +=
      (mouse.current[1] * 0.035 - groupRef.current.rotation.x) * 0.025;
    groupRef.current.rotation.y +=
      (mouse.current[0] * 0.035 - groupRef.current.rotation.y) * 0.025;
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef} geometry={pointsGeo}>
        <pointsMaterial
          size={0.09}
          color="#22c55e"
          transparent
          opacity={0.7}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <lineSegments ref={linesRef} geometry={lineGeo}>
        <lineBasicMaterial
          color="#22c55e"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

export default function ParticleField() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 12], fov: 65 }}
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <Network />
        </Suspense>
      </Canvas>
    </div>
  );
}
