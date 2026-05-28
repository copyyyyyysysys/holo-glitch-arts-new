import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";

function PixelMesh() {
  const group = useRef<THREE.Group>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((_, dt) => {
    if (!group.current) return;
    const targetY = mouse.x * 0.6;
    const targetX = mouse.y * 0.3;
    group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, dt * 3);
    group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, dt * 3);
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
        {/* Core pixel cube */}
        <mesh castShadow>
          <boxGeometry args={[1.6, 1.6, 1.6]} />
          <meshStandardMaterial
            color="#FF2A2A"
            emissive="#FF2A2A"
            emissiveIntensity={0.4}
            metalness={0.3}
            roughness={0.35}
            flatShading
          />
        </mesh>
        {/* Wireframe overlay */}
        <mesh>
          <boxGeometry args={[1.65, 1.65, 1.65]} />
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.15} />
        </mesh>
        {/* Outer distorted blob */}
        <mesh scale={2.4}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshDistortMaterial
            color="#FF2A2A"
            transparent
            opacity={0.12}
            distort={0.4}
            speed={2}
            wireframe
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function PixelCubeScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-3, -2, -2]} intensity={2} color="#FF2A2A" />
      <PixelMesh />
    </Canvas>
  );
}
