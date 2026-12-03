import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, Float } from '@react-three/drei';
import './AgentBot3D.css';

const SHELL = '#12151a';
const SIGNAL = '#c6ff4a';

function BotModel() {
  const group = useRef(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    const targetY = state.pointer.x * 0.45;
    const targetX = -state.pointer.y * 0.18;
    group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, delta * 3);
    group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, delta * 3);
  });

  return (
    <Float speed={1.6} rotationIntensity={0.12} floatIntensity={0.35}>
      <group ref={group} rotation={[0, -0.2, 0]}>
        {/* head */}
        <mesh position={[0, 0.28, 0]} castShadow>
          <boxGeometry args={[1.5, 1.3, 1.05]} />
          <meshStandardMaterial color={SHELL} metalness={0.55} roughness={0.4} />
          <Edges scale={1.002} threshold={15} color={SIGNAL} />
        </mesh>

        {/* face plate */}
        <mesh position={[0, 0.22, 0.535]}>
          <planeGeometry args={[1.32, 1.12]} />
          <meshBasicMaterial color="#0a0c0f" transparent opacity={0.55} />
        </mesh>

        {/* eyes */}
        <mesh position={[-0.32, 0.42, 0.56]}>
          <boxGeometry args={[0.28, 0.11, 0.04]} />
          <meshBasicMaterial color={SIGNAL} />
        </mesh>
        <mesh position={[0.32, 0.42, 0.56]}>
          <boxGeometry args={[0.28, 0.11, 0.04]} />
          <meshBasicMaterial color={SIGNAL} />
        </mesh>

        {/* voice grille */}
        <mesh position={[0, 0.02, 0.56]}>
          <boxGeometry args={[0.5, 0.16, 0.02]} />
          <meshBasicMaterial color={SIGNAL} transparent opacity={0.35} />
        </mesh>
        {[-0.15, 0, 0.15].map((x) => (
          <mesh key={x} position={[x, 0.02, 0.575]}>
            <boxGeometry args={[0.02, 0.16, 0.01]} />
            <meshBasicMaterial color="#0a0c0f" />
          </mesh>
        ))}

        {/* antenna */}
        <mesh position={[0, 1.13, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.36, 8]} />
          <meshBasicMaterial color={SIGNAL} />
        </mesh>
        <mesh position={[0, 1.34, 0]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color={SIGNAL} />
        </mesh>

        {/* ears */}
        {[-0.82, 0.82].map((x) => (
          <mesh key={x} position={[x, 0.25, 0]}>
            <boxGeometry args={[0.12, 0.34, 0.42]} />
            <meshStandardMaterial color={SHELL} metalness={0.5} roughness={0.4} />
            <Edges scale={1.01} threshold={15} color={SIGNAL} />
          </mesh>
        ))}

        {/* neck + shoulders */}
        <mesh position={[0, -0.48, 0]}>
          <cylinderGeometry args={[0.16, 0.2, 0.28, 12]} />
          <meshStandardMaterial color={SHELL} metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.95, 0]}>
          <boxGeometry args={[1.95, 0.68, 0.9]} />
          <meshStandardMaterial color={SHELL} metalness={0.55} roughness={0.4} />
          <Edges scale={1.002} threshold={15} color={SIGNAL} />
        </mesh>
        <mesh position={[0, -0.72, 0.46]}>
          <boxGeometry args={[0.34, 0.1, 0.02]} />
          <meshBasicMaterial color={SIGNAL} />
        </mesh>
      </group>
    </Float>
  );
}

export default function AgentBot3D() {
  return (
    <div className="bot3d" aria-label="Animated wireframe prototype of AGENT-01">
      <Canvas
        camera={{ position: [0, 0.05, 4.6], fov: 36 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.9} />
        <pointLight position={[3, 3, 4]} intensity={25} color={SIGNAL} />
        <pointLight position={[-3, -1, 2]} intensity={8} color="#7ea6ff" />
        <BotModel />
      </Canvas>
    </div>
  );
}
