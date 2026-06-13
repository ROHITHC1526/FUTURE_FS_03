import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

/* ---- Dumbbell Mesh (procedural) ---- */
function Dumbbell({ position, rotation, scale = 1 }) {
  const ref = useRef();

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.3;
      ref.current.rotation.z += delta * 0.15;
    }
  });

  return (
    <group ref={ref} position={position} rotation={rotation} scale={scale}>
      {/* Bar */}
      <mesh>
        <cylinderGeometry args={[0.08, 0.08, 2.8, 16]} />
        <meshStandardMaterial color="#888888" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Left weight */}
      <mesh position={[0, -1.3, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.3, 32]} />
        <meshStandardMaterial color="#C0C0C0" metalness={0.95} roughness={0.1} />
      </mesh>
      <mesh position={[0, -1.6, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.25, 32]} />
        <meshStandardMaterial color="#aaaaaa" metalness={0.9} roughness={0.15} />
      </mesh>
      {/* Right weight */}
      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.3, 32]} />
        <meshStandardMaterial color="#C0C0C0" metalness={0.95} roughness={0.1} />
      </mesh>
      <mesh position={[0, 1.6, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.25, 32]} />
        <meshStandardMaterial color="#aaaaaa" metalness={0.9} roughness={0.15} />
      </mesh>
    </group>
  );
}

/* ---- Particle System ---- */
function Particles({ count = 500 }) {
  const ref = useRef();

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 20;
      pos[i + 1] = (Math.random() - 0.5) * 20;
      pos[i + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const posAttr = ref.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      posAttr.array[i * 3 + 1] += delta * 0.15;
      if (posAttr.array[i * 3 + 1] > 10) {
        posAttr.array[i * 3 + 1] = -10;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#C0C0C0"
        size={0.03}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

/* ---- Parallax Camera ---- */
function CameraRig() {
  const { camera } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });

  useFrame(() => {
    camera.position.x += (mouseRef.current.x * 0.5 - camera.position.x) * 0.02;
    camera.position.y += (mouseRef.current.y * 0.3 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });

  // Track mouse
  if (typeof window !== 'undefined') {
    window.addEventListener('mousemove', (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true, once: false });
  }

  return null;
}

/* ---- Main 3D Scene ---- */
export default function Hero3DScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <fog attach="fog" args={['#000000', 5, 18]} />
        <ambientLight intensity={0.15} />
        <pointLight position={[5, 5, 5]} intensity={0.8} color="#C0C0C0" />
        <pointLight position={[-5, -3, 3]} intensity={0.5} color="#E8E8E8" />
        <pointLight position={[0, 3, -5]} intensity={0.3} color="#ffffff" />

        {/* Floating Dumbbells */}
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
          <Dumbbell position={[-3, 1, -2]} rotation={[0.5, 0.3, 0.8]} scale={0.7} />
        </Float>
        <Float speed={2} rotationIntensity={0.8} floatIntensity={1}>
          <Dumbbell position={[3.5, -1, -3]} rotation={[1, -0.5, 0.3]} scale={0.5} />
        </Float>
        <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
          <Dumbbell position={[-1.5, -2, -1]} rotation={[-0.3, 0.8, 1.2]} scale={0.4} />
        </Float>
        <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.9}>
          <Dumbbell position={[2, 2.5, -4]} rotation={[0.8, -0.2, 0.5]} scale={0.35} />
        </Float>

        {/* Particles */}
        <Particles count={400} />

        {/* Stars Background */}
        <Stars radius={50} depth={50} count={1000} factor={3} fade speed={0.5} />

        {/* Camera Parallax */}
        <CameraRig />

        {/* Post Processing */}
        <EffectComposer>
          <Bloom
            intensity={0.5}
            luminanceThreshold={0.6}
            luminanceSmoothing={0.4}
            radius={0.4}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
