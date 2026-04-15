"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 800;
const particlePositions = (() => {
  const pos = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 20;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }
  return pos;
})();

function StarField() {
  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.015;
      ref.current.rotation.x = state.clock.elapsedTime * 0.008;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#5eead4" size={0.025} sizeAttenuation transparent opacity={0.5} />
    </points>
  );
}

function OrbitRings() {
  const r1 = useRef<THREE.Mesh>(null);
  const r2 = useRef<THREE.Mesh>(null);
  const r3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (r1.current) { r1.current.rotation.z = t * 0.2; r1.current.rotation.x = Math.PI / 3; }
    if (r2.current) { r2.current.rotation.z = -t * 0.15; r2.current.rotation.x = Math.PI / 2.2; r2.current.rotation.y = Math.PI / 5; }
    if (r3.current) { r3.current.rotation.z = t * 0.1; r3.current.rotation.x = Math.PI / 1.8; r3.current.rotation.y = -Math.PI / 3; }
  });

  return (
    <>
      <mesh ref={r1} scale={3.5}>
        <torusGeometry args={[1, 0.004, 16, 120]} />
        <meshBasicMaterial color="#5eead4" transparent opacity={0.25} />
      </mesh>
      <mesh ref={r2} scale={4.2}>
        <torusGeometry args={[1, 0.003, 16, 120]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.15} />
      </mesh>
      <mesh ref={r3} scale={5}>
        <torusGeometry args={[1, 0.002, 16, 120]} />
        <meshBasicMaterial color="#5eead4" transparent opacity={0.08} />
      </mesh>
    </>
  );
}

export default function HeroScene() {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <StarField />
        <OrbitRings />
      </Canvas>
    </div>
  );
}
