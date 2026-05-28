import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function ParticleField({ count = 1500 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const { mouse, viewport } = useThree();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.04;
    // Parallax follow mouse
    const targetX = (mouse.x * viewport.width) / 30;
    const targetY = (mouse.y * viewport.height) / 30;
    ref.current.position.x += (targetX - ref.current.position.x) * 0.05;
    ref.current.position.y += (targetY - ref.current.position.y) * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#ff2a2a"
        sizeAttenuation
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function MouseLight() {
  const ref = useRef<THREE.PointLight>(null);
  const { mouse, viewport } = useThree();
  useFrame(() => {
    if (!ref.current) return;
    const x = (mouse.x * viewport.width) / 2;
    const y = (mouse.y * viewport.height) / 2;
    ref.current.position.x += (x - ref.current.position.x) * 0.08;
    ref.current.position.y += (y - ref.current.position.y) * 0.08;
  });
  return <pointLight ref={ref} color="#ff3030" intensity={3} distance={10} />;
}

export const ContactScene = () => {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 60 }}
      gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
    >
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 6, 18]} />
      <ambientLight intensity={0.2} />
      <MouseLight />
      <ParticleField count={1200} />
    </Canvas>
  );
};

export default ContactScene;
