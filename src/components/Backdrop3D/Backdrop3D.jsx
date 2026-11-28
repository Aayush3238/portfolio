import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import './Backdrop3D.css';

const INK = '#0c0c0d';
const ACCENT = '#e8451f';

const CAM_Z = 12;
const CAM_FOV = 50;
const REF_ASPECT = 1.6;
const HALF_H = CAM_Z * Math.tan((CAM_FOV * Math.PI) / 360);
const REF_H = HALF_H * 2;
const REF_W = REF_H * REF_ASPECT;
const FIT_MIN = 0.3;
const FIT_MAX = 1.15;

const DUST_X = 14;
const DUST_Y = 11;
const DUST_FILL = 0.75;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function fitFor(viewportWidth) {
  return clamp(viewportWidth / REF_W, FIT_MIN, FIT_MAX);
}

const SHAPES = [
  () => new THREE.IcosahedronGeometry(1, 0),
  () => new THREE.OctahedronGeometry(1, 0),
  () => new THREE.TetrahedronGeometry(1, 0),
  () => new THREE.BoxGeometry(1.15, 1.15, 1.15),
  () => new THREE.DodecahedronGeometry(1, 0),
];

function makeRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function scrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
}

function makeNodes(count) {
  const rand = makeRandom(20261015);
  return Array.from({ length: count }, (_, i) => ({
    geoIndex: Math.floor(rand() * SHAPES.length),
    size: 0.4 + rand() * 0.95,
    nx: rand() * 2 - 1,
    ny: rand() * 2 - 1,
    z: rand() * 14 - 9,
    rotation: [rand() * Math.PI, rand() * Math.PI, rand() * Math.PI],
    speed: 0.07 + rand() * 0.16,
    drift: 0.12 + rand() * 0.3,
    accent: i % 6 === 0,
  }));
}

function WireNodes({ nodes, reduced }) {
  const groupRef = useRef();
  const meshRefs = useRef([]);
  const edges = useMemo(() => SHAPES.map((make) => new THREE.EdgesGeometry(make())), []);

  useFrame((state) => {
    const { viewport, clock } = state;
    const fit = fitFor(viewport.width);
    const spreadX = viewport.width * 0.62;
    const spreadY = viewport.height * 0.62;

    nodes.forEach((node, i) => {
      const mesh = meshRefs.current[i];
      if (!mesh) return;
      const t = clock.getElapsedTime();
      mesh.scale.setScalar(node.size * fit);
      mesh.position.x = node.nx * spreadX;
      mesh.position.y = node.ny * spreadY;
      mesh.position.z = node.z;
      if (reduced) {
        mesh.rotation.set(node.rotation[0], node.rotation[1], node.rotation[2]);
        return;
      }
      mesh.rotation.x = node.rotation[0] + t * node.speed * 0.55;
      mesh.rotation.y = node.rotation[1] + t * node.speed;
      mesh.position.y += Math.sin(t * node.drift + i * 1.7) * 0.4 * fit;
      mesh.position.x += Math.cos(t * node.drift * 0.7 + i) * 0.3 * fit;
    });

    if (reduced || !groupRef.current) return;
    const p = scrollProgress();
    groupRef.current.rotation.y = p * 0.95;
    groupRef.current.position.y = p * 5;
    groupRef.current.position.z = -p * 7;
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <lineSegments
          key={i}
          ref={(el) => {
            meshRefs.current[i] = el;
          }}
          geometry={edges[node.geoIndex]}
          position={[0, 0, node.z]}
          rotation={node.rotation}
          scale={node.size}
        >
          <lineBasicMaterial
            color={node.accent ? ACCENT : INK}
            transparent
            opacity={node.accent ? 0.32 : 0.2}
            depthWrite={false}
          />
        </lineSegments>
      ))}
    </group>
  );
}

function Dust({ count, reduced }) {
  const ref = useRef();

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      array[i * 3] = (Math.random() - 0.5) * DUST_X * 2;
      array[i * 3 + 1] = (Math.random() - 0.5) * DUST_Y * 2;
      array[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    return array;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    const { viewport, clock } = state;
    ref.current.scale.set(
      (viewport.width * DUST_FILL) / DUST_X,
      (viewport.height * DUST_FILL) / DUST_Y,
      1
    );
    if (reduced) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.012;
    ref.current.position.y = scrollProgress() * 3.5;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={INK}
        size={0.035}
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function Scene({ reduced }) {
  const width = useThree((state) => state.size.width);
  const height = useThree((state) => state.size.height);
  const fit = fitFor(REF_H * (width / Math.max(1, height)));
  const span = clamp((fit - FIT_MIN) / (1 - FIT_MIN), 0, 1);
  const nodeCount = Math.round(11 + 7 * span);
  const dustCount = Math.round(120 + 140 * span);
  const nodes = useMemo(() => makeNodes(nodeCount), [nodeCount]);

  return (
    <>
      <WireNodes nodes={nodes} reduced={reduced} />
      <Dust count={dustCount} reduced={reduced} />
    </>
  );
}

export default function Backdrop3D() {
  const [state, setState] = useState({ webgl: false, reduced: false });
  const [frameloop, setFrameloop] = useState('always');

  useEffect(() => {
    let canvas;
    try {
      canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      setState({
        webgl: Boolean(gl),
        reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      });
    } catch {
      setState((s) => ({ ...s, webgl: false }));
    } finally {
      canvas = null;
    }
  }, []);

  useEffect(() => {
    const update = () =>
      setFrameloop(document.hidden || state.reduced ? 'demand' : 'always');
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, [state.reduced]);

  if (!state.webgl) return null;

  return (
    <div className="backdrop3d" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, CAM_Z], fov: CAM_FOV }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        frameloop={frameloop}
      >
        <Scene reduced={state.reduced} />
      </Canvas>
    </div>
  );
}
