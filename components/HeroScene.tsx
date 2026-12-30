"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function ShieldCore({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y += (pointer.current.x * 0.45 - group.current.rotation.y) * 0.06;
      group.current.rotation.x += (-pointer.current.y * 0.28 - group.current.rotation.x) * 0.06;
    }
    if (inner.current) {
      inner.current.rotation.y = t * 0.35;
      inner.current.rotation.z = Math.sin(t * 0.4) * 0.12;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.3} rotationIntensity={0.25} floatIntensity={0.55}>
        <mesh ref={inner}>
          <icosahedronGeometry args={[1.12, 1]} />
          <meshStandardMaterial color="#8d7dff" roughness={0.18} metalness={0.42} emissive="#4b3cc4" emissiveIntensity={0.28} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.28, 1]} />
          <meshBasicMaterial color="#7ad7f5" wireframe transparent opacity={0.32} />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, 0.2, 0.4]}>
          <torusGeometry args={[1.72, 0.018, 16, 120]} />
          <meshStandardMaterial color="#c4bbff" emissive="#6d5df0" emissiveIntensity={0.6} />
        </mesh>
        <mesh rotation={[0.4, Math.PI / 3, 0.2]}>
          <torusGeometry args={[2.05, 0.012, 12, 140]} />
          <meshStandardMaterial color="#7ad7f5" emissive="#0e86b4" emissiveIntensity={0.45} />
        </mesh>
      </Float>
    </group>
  );
}

function OrbitNodes() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.18;
  });
  const nodes = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return [Math.cos(a) * 2.35, Math.sin(a * 1.4) * 0.35, Math.sin(a) * 2.35] as [number, number, number];
      }),
    [],
  );
  return (
    <group ref={ref}>
      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial color={i % 2 ? "#7ad7f5" : "#b4a8ff"} emissive={i % 2 ? "#0e86b4" : "#5b4bd6"} emissiveIntensity={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(180 * 3);
    for (let i = 0; i < 180; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.03;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.028} color="#c9c4ff" transparent opacity={0.7} depthWrite={false} />
    </points>
  );
}

export default function HeroScene({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  return (
    <Canvas
      dpr={[1, 1.25]}
      frameloop="always"
      performance={{ min: 0.5 }}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.55} />
      <pointLight position={[4, 3, 4]} intensity={18} color="#b4a8ff" />
      <pointLight position={[-4, -2, 3]} intensity={12} color="#7ad7f5" />
      <Particles />
      <ShieldCore pointer={pointer} />
      <OrbitNodes />
    </Canvas>
  );
}
