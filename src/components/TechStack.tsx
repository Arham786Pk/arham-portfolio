"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Physics, RigidBody, BallCollider } from "@react-three/rapier";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import * as THREE from "three";
import type { RapierRigidBody } from "@react-three/rapier";

const COLORS = ["#5eead4", "#8b5cf6", "#22d3ee", "#10b981", "#3b82f6"];
const SCALES = [0.7, 0.8, 1, 1, 1];
const sphereGeometry = new THREE.SphereGeometry(1, 28, 28);

// Pre-compute random start positions outside render
const startPositions: [number, number, number][] = Array.from({ length: 30 }, () => [
  (Math.random() - 0.5) * 8,
  Math.random() * 20 - 25,
  (Math.random() - 0.5) * 8,
]);

function TechSphere({ index }: { index: number }) {
  const api = useRef<RapierRigidBody>(null);
  const scale = SCALES[index % SCALES.length];
  const color = COLORS[index % COLORS.length];
  const startPos = startPositions[index];

  useFrame((_, delta) => {
    if (!api.current) return;
    const pos = api.current.translation();
    const d = new THREE.Vector3(pos.x, pos.y, pos.z).normalize();
    api.current.applyImpulse(
      { x: d.x * -50 * delta * scale, y: d.y * -150 * delta * scale, z: d.z * -50 * delta * scale },
      true
    );
  });

  return (
    <RigidBody
      ref={api}
      position={startPos}
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <mesh scale={scale} geometry={sphereGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={color}
          emissive="#ffffff"
          emissiveIntensity={0.3}
          metalness={0.5}
          roughness={1}
          clearcoat={0.1}
        />
      </mesh>
    </RigidBody>
  );
}

function Pointer() {
  const ref = useRef<RapierRigidBody>(null);
  const pos = useRef(new THREE.Vector3());
  const { viewport, pointer } = useThree();

  useFrame(() => {
    if (!ref.current) return;
    const target = new THREE.Vector3(
      (pointer.x * viewport.width) / 2,
      (pointer.y * viewport.height) / 2,
      0
    );
    pos.current.lerp(target, 0.2);
    ref.current.setNextKinematicTranslation(pos.current);
  });

  return (
    <RigidBody ref={ref} type="kinematicPosition" colliders={false}>
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={1} />
      <spotLight position={[20, 20, 25]} penumbra={1} angle={0.2} castShadow shadow-mapSize={512} />
      <directionalLight position={[0, 5, -4]} intensity={2} />
      <Physics gravity={[0, 0, 0]}>
        <Pointer />
        {[...Array(30)].map((_, i) => (
          <TechSphere key={i} index={i} />
        ))}
      </Physics>
      <EffectComposer enableNormalPass={false}>
        <N8AO color="#0f002c" aoRadius={2} intensity={1.15} />
      </EffectComposer>
    </>
  );
}

function useIsDesktop() {
  const [val, setVal] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth > 1024 : false
  );
  useEffect(() => {
    const handler = () => setVal(window.innerWidth > 1024);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return val;
}

export default function TechStack() {
  const isDesktop = useIsDesktop();

  if (!isDesktop) return null;

  return (
    <section style={{ width: "100%", height: "100vh", position: "relative", overflow: "clip", marginTop: "50px", marginBottom: "-100px" }}>
      <h2 style={{
        position: "absolute",
        top: "120px",
        left: "50%",
        transform: "translateX(-50%)",
        fontSize: "80px",
        fontWeight: 800,
        textTransform: "uppercase",
        letterSpacing: "-2px",
        zIndex: 10,
        pointerEvents: "none",
        background: "linear-gradient(135deg, var(--accent), #2dd4bf)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}>
        My Techstack
      </h2>
      <Canvas
        shadows
        gl={{ alpha: true, stencil: false, antialias: false }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        onCreated={(state) => { state.gl.toneMappingExposure = 1.5; }}
        style={{ background: "transparent" }}
      >
        <Scene />
      </Canvas>
    </section>
  );
}
