import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, Float } from '@react-three/drei';
import './AgentBot3D.css';

const SHELL = '#171512';
const EDGE = '#e8e2d4';
const EYE = '#b23a22';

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
        <mesh position={[0, 0.28, 0]}>
          <boxGeometry args={[1.5, 1.3, 1.05]} />
          <meshStandardMaterial color={SHELL} metalness={0.4} roughness={0.55} />
          <Edges scale={1.002} threshold={15} color={EDGE} />
        </mesh>

        <mesh position={[0, 0.22, 0.535]}>
          <planeGeometry args={[1.32, 1.12]} />
          <meshBasicMaterial color="#0c0b0a" transparent opacity={0.6} />
        </mesh>

        <mesh position={[-0.32, 0.42, 0.56]}>
          <boxGeometry args={[0.28, 0.11, 0.04]} />
          <meshBasicMaterial color={EYE} />
        </mesh>
        <mesh position={[0.32, 0.42, 0.56]}>
          <boxGeometry args={[0.28, 0.11, 0.04]} />
          <meshBasicMaterial color={EYE} />
        </mesh>

        <mesh position={[0, 0.02, 0.56]}>
          <boxGeometry args={[0.5, 0.16, 0.02]} />
          <meshBasicMaterial color={EYE} transparent opacity={0.4} />
        </mesh>
        {[-0.15, 0, 0.15].map((x) => (
          <mesh key={x} position={[x, 0.02, 0.575]}>
            <boxGeometry args={[0.02, 0.16, 0.01]} />
            <meshBasicMaterial color="#0c0b0a" />
          </mesh>
        ))}

        <mesh position={[0, 1.13, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.36, 8]} />
          <meshBasicMaterial color={EDGE} />
        </mesh>
        <mesh position={[0, 1.34, 0]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color={EYE} />
        </mesh>

        {[-0.82, 0.82].map((x) => (
          <mesh key={x} position={[x, 0.25, 0]}>
            <boxGeometry args={[0.12, 0.34, 0.42]} />
            <meshStandardMaterial color={SHELL} metalness={0.4} roughness={0.55} />
            <Edges scale={1.01} threshold={15} color={EDGE} />
          </mesh>
        ))}

        <mesh position={[0, -0.48, 0]}>
          <cylinderGeometry args={[0.16, 0.2, 0.28, 12]} />
          <meshStandardMaterial color={SHELL} metalness={0.4} roughness={0.55} />
        </mesh>
        <mesh position={[0, -0.95, 0]}>
          <boxGeometry args={[1.95, 0.68, 0.9]} />
          <meshStandardMaterial color={SHELL} metalness={0.4} roughness={0.55} />
          <Edges scale={1.002} threshold={15} color={EDGE} />
        </mesh>
        <mesh position={[0, -0.72, 0.46]}>
          <boxGeometry args={[0.34, 0.1, 0.02]} />
          <meshBasicMaterial color={EYE} />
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
        <ambientLight intensity={1.1} />
        <pointLight position={[3, 3, 4]} intensity={22} color={EDGE} />
        <pointLight position={[-3, -1, 2]} intensity={6} color={EYE} />
        <BotModel />
      </Canvas>
    </div>
  );
}
