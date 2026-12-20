// Phase 6: 3D loading screen with bloom glow
import { useEffect, useState, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

function SpinningGeo() {
  const outerRef = useRef<THREE.Mesh>(null!);
  const innerRef = useRef<THREE.Mesh>(null!);
  const coreRef  = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    outerRef.current.rotation.y = t * 1.0;
    outerRef.current.rotation.x = t * 0.55;
    outerRef.current.rotation.z = t * 0.3;
    innerRef.current.rotation.y = -t * 1.5;
    innerRef.current.rotation.x = t * 0.8;
    coreRef.current.rotation.y  = t * 2.5;
  });

  return (
    <Float speed={2} floatIntensity={0.5}>
      <group>
        {/* Outer wireframe octahedron */}
        <mesh ref={outerRef}>
          <octahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial
            color="#22c55e"
            emissive="#22c55e"
            emissiveIntensity={1.8}
            wireframe
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Mid wireframe icosahedron */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.9, 1]} />
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#06b6d4"
            emissiveIntensity={2.0}
            wireframe
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* Inner glowing core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.35, 2]} />
          <meshStandardMaterial
            color="#4ade80"
            emissive="#4ade80"
            emissiveIntensity={4.0}
            metalness={0}
            roughness={0}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function LoadingScreen() {
  const [visible, setVisible]   = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start    = performance.now();
    const duration = 2200;
    const tick = (now: number) => {
      const p = Math.min(((now - start) / duration) * 100, 100);
      setProgress(Math.round(p));
      if (p < 100) requestAnimationFrame(tick);
      else setTimeout(() => setVisible(false), 350);
    };
    requestAnimationFrame(tick);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: '#030712',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
          }}
        >
          {/* 3D canvas */}
          <div style={{ width: 210, height: 210 }}>
            <Canvas
              camera={{ position: [0, 0, 4.5], fov: 50 }}
              gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
            >
              <ambientLight intensity={0.1} />
              <pointLight position={[3, 3, 3]}   intensity={3.5} color="#22c55e" />
              <pointLight position={[-3, -3, -3]} intensity={2.0} color="#06b6d4" />
              <Suspense fallback={null}>
                <SpinningGeo />
                <EffectComposer multisampling={0}>
                  <Bloom
                    intensity={2.2}
                    luminanceThreshold={0.1}
                    luminanceSmoothing={0.85}
                    mipmapBlur
                  />
                </EffectComposer>
              </Suspense>
            </Canvas>
          </div>

          {/* Brand name */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.55 }}
            style={{
              fontFamily: 'Fira Code, monospace',
              fontSize: 18,
              letterSpacing: 2,
            }}
          >
            <span style={{ color: '#4b5563' }}>&lt;</span>
            <span style={{ color: '#22c55e' }}>Sathish</span>
            <span style={{ color: '#4b5563' }}>.</span>
            <span style={{ color: '#06b6d4' }}>dev</span>
            <span style={{ color: '#4b5563' }}>/&gt;</span>
          </motion.div>

          {/* Progress bar */}
          <div
            style={{
              width: 220,
              height: 3,
              background: '#1f2937',
              borderRadius: 99,
              overflow: 'hidden',
            }}
          >
            <motion.div
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #15803d, #22c55e, #06b6d4)',
                borderRadius: 99,
                boxShadow: '0 0 8px #22c55e88',
              }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.12, ease: 'linear' }}
            />
          </div>

          <span
            style={{
              fontFamily: 'Fira Code, monospace',
              color: '#374151',
              fontSize: 12,
            }}
          >
            {progress}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
