"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { PointLight, Points } from "three";

const PARTICLE_COUNT = 250;

type HeroSceneProps = {
  active?: boolean;
};

function CameraRig() {
  const elapsed = useRef(0);

  useFrame((state, delta) => {
    elapsed.current += delta;
    const t = elapsed.current;
    state.camera.position.x = Math.sin(t * 0.15) * 0.4;
    state.camera.position.y = Math.cos(t * 0.12) * 0.25;
    state.camera.lookAt(0, 0, 0);
  });

  return null;
}

function AnimatedLights() {
  const pointRef = useRef<PointLight>(null);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    elapsed.current += delta;
    const t = elapsed.current;
    if (pointRef.current) {
      pointRef.current.intensity = 0.9 + Math.sin(t * 0.8) * 0.25;
      pointRef.current.position.x = Math.sin(t * 0.2) * 6;
      pointRef.current.position.y = Math.cos(t * 0.25) * 4;
    }
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <pointLight
        ref={pointRef}
        position={[6, 4, 8]}
        intensity={1}
        color="#a5b4fc"
      />
      <pointLight position={[-6, -4, 6]} intensity={0.45} color="#6366f1" />
      <directionalLight position={[0, 5, 10]} intensity={0.45} color="#e0e7ff" />
    </>
  );
}

function ParticleField() {
  const ref = useRef<Points>(null);

  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const vel = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
      vel[i * 3] = (Math.random() - 0.5) * 0.3;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.2;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.15;
    }
    return { positions: pos, velocities: vel };
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;

    const posAttr = ref.current.geometry.attributes.position;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      arr[i3] += velocities[i3] * delta;
      arr[i3 + 1] += velocities[i3 + 1] * delta;
      arr[i3 + 2] += velocities[i3 + 2] * delta;

      if (arr[i3] > 8) arr[i3] = -8;
      if (arr[i3] < -8) arr[i3] = 8;
      if (arr[i3 + 1] > 5) arr[i3 + 1] = -5;
      if (arr[i3 + 1] < -5) arr[i3 + 1] = 5;
      if (arr[i3 + 2] > 4) arr[i3 + 2] = -4;
      if (arr[i3 + 2] < -4) arr[i3 + 2] = 4;
    }

    posAttr.needsUpdate = true;
    ref.current.rotation.y += delta * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#a5b4fc"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function Scene() {
  return (
    <>
      <CameraRig />
      <AnimatedLights />
      <ParticleField />
    </>
  );
}

export function HeroScene({ active = true }: HeroSceneProps) {
  return (
    <div className="absolute inset-0 h-full w-full">
      <Canvas
        className="h-full w-full"
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 0, 8], fov: 55, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
