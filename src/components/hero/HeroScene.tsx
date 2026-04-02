"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  RoundedBox,
  MeshTransmissionMaterial,
  Environment,
  Stars,
  ContactShadows,
  Sparkles,
} from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { Group, Mesh } from "three";

function CinematicCameraRig() {
  const target = useRef({ x: 0, y: 0 });
  const smooth = useRef({ x: 0, y: 0 });
  const { camera } = useThree();

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((_, delta) => {
    const l = 1 - Math.pow(0.0015, delta);
    smooth.current.x += (target.current.x * 0.42 - smooth.current.x) * l;
    smooth.current.y += (target.current.y * 0.42 * 0.68 - smooth.current.y) * l;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, smooth.current.x * 0.62, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, smooth.current.y * 0.4 + 0.12, 0.08);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function DepthFog() {
  const { scene } = useThree();
  useEffect(() => {
    const fog = new THREE.FogExp2("#0a0f18", 0.038);
    scene.fog = fog;
    return () => {
      scene.fog = null;
    };
  }, [scene]);
  return null;
}

function FloatingCard({
  position,
  color,
  delay,
  scale = 1,
}: {
  position: [number, number, number];
  color: string;
  delay: number;
  scale?: number;
}) {
  const meshRef = useRef<Mesh>(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime + delay;
    meshRef.current.rotation.x = Math.sin(t * 0.38) * 0.1;
    meshRef.current.rotation.y = Math.cos(t * 0.32) * 0.14;
  });

  return (
    <Float speed={1.85} rotationIntensity={0.42} floatIntensity={0.62}>
      <RoundedBox
        ref={meshRef}
        args={[1.6 * scale, 1 * scale, 0.09]}
        radius={0.14}
        smoothness={5}
        position={position}
        castShadow
      >
        <MeshTransmissionMaterial
          backside
          samples={8}
          resolution={320}
          transmission={0.94}
          thickness={0.42}
          roughness={0.18}
          chromaticAberration={0.08}
          ior={1.15}
          color={color}
        />
      </RoundedBox>
    </Float>
  );
}

function DepthBackdrop() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * 0.03;
  });
  return (
    <mesh ref={ref} position={[0, 0, -3.2]} scale={[3.8, 2.4, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshPhysicalMaterial
        color="#0f172a"
        transparent
        opacity={0.35}
        roughness={0.85}
        metalness={0.15}
      />
    </mesh>
  );
}

function WorkspaceOrbit() {
  const group = useRef<Group>(null);
  const slow = useRef<Group>(null);

  useFrame((state) => {
    if (!group.current || !slow.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = t * 0.065;
    slow.current.rotation.y = t * 0.028;
  });

  return (
    <group ref={group}>
      <group ref={slow}>
        <FloatingCard position={[-1.45, 0.5, -0.85]} color="#38bdf8" delay={0} scale={0.72} />
        <FloatingCard position={[1.35, -0.35, -1.1]} color="#818cf8" delay={0.9} scale={0.68} />
      </group>
      <FloatingCard position={[-1.15, 0.28, 0.15]} color="#22d3ee" delay={0} scale={1} />
      <FloatingCard position={[1.05, -0.22, -0.35]} color="#a78bfa" delay={1.15} scale={1} />
      <FloatingCard position={[0.15, 0.95, 0.55]} color="#f472b6" delay={0.55} scale={0.88} />
      <FloatingCard position={[0.55, -0.75, 0.35]} color="#34d399" delay={1.4} scale={0.55} />
    </group>
  );
}

function AmbientParticles() {
  return (
    <>
      <Stars radius={80} depth={55} count={1400} factor={3.2} saturation={0} fade speed={0.28} />
      <Sparkles
        count={90}
        scale={[7, 5, 4]}
        size={2}
        speed={0.35}
        opacity={0.45}
        color="#94a3b8"
      />
      <Sparkles
        count={45}
        position={[0, 0, -1.5]}
        scale={[5, 4, 3]}
        size={3.5}
        speed={0.2}
        opacity={0.28}
        color="#38bdf8"
      />
    </>
  );
}

export function HeroScene() {
  return (
    <Canvas
      className="h-full w-full"
      dpr={[1, 1.75]}
      shadows
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      camera={{ position: [0, 0, 6.8], fov: 36, near: 0.1, far: 48 }}
    >
      <color attach="background" args={["transparent"]} />
      <DepthFog />
      <CinematicCameraRig />
      <ambientLight intensity={0.42} />
      <spotLight
        position={[6, 8, 6]}
        angle={0.35}
        penumbra={0.85}
        intensity={1.35}
        color="#f8fafc"
        castShadow
      />
      <directionalLight position={[-5, 4, 2]} intensity={0.55} color="#93c5fd" />
      <directionalLight position={[2, -3, -4]} intensity={0.28} color="#c4b5fd" />
      <Environment preset="city" environmentIntensity={0.85} />
      <DepthBackdrop />
      <WorkspaceOrbit />
      <ContactShadows
        position={[0, -1.55, 0]}
        opacity={0.55}
        scale={14}
        blur={2.4}
        far={9}
        color="#0f172a"
      />
      <AmbientParticles />
    </Canvas>
  );
}
