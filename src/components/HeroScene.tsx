import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";

// Central rotating wireframe icosahedron — represents a "core module"
function CoreShape() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.15;
      ref.current.rotation.y += delta * 0.22;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshStandardMaterial
          color="#5EEAD4"
          wireframe
          emissive="#5EEAD4"
          emissiveIntensity={0.25}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshBasicMaterial color="#0F1417" transparent opacity={0.85} />
      </mesh>
    </Float>
  );
}

// Small orbiting "data block" cubes — nod to REST payloads / schema blocks
function OrbitBlock({
  radius,
  speed,
  offset,
  size,
  color,
}: {
  radius: number;
  speed: number;
  offset: number;
  size: number;
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + offset;
    if (ref.current) {
      ref.current.position.set(Math.cos(t) * radius, Math.sin(t * 0.6) * 0.6, Math.sin(t) * radius);
      ref.current.rotation.x = t;
      ref.current.rotation.y = t * 0.7;
    }
  });

  return (
    <mesh ref={ref}>
      <boxGeometry args={[size, size, size]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} />
    </mesh>
  );
}

function Rig() {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.03;
    camera.position.y += (pointer.y * 0.4 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={40} color="#5EEAD4" />
      <pointLight position={[-4, -2, -3]} intensity={20} color="#FBBF24" />

      <Suspense fallback={null}>
        <CoreShape />
        <OrbitBlock radius={2.3} speed={0.6} offset={0} size={0.22} color="#FBBF24" />
        <OrbitBlock radius={2.7} speed={0.4} offset={2.1} size={0.16} color="#5EEAD4" />
        <OrbitBlock radius={2.0} speed={0.8} offset={4.2} size={0.12} color="#7FB0FF" />
        <Environment preset="city" />
      </Suspense>

      <Rig />
    </Canvas>
  );
}
