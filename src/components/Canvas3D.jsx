import { Component, Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Html,
  useGLTF,
} from '@react-three/drei';
import * as THREE from 'three';
import { progressRef, featureFocusRef } from '../scrollState';

const MODEL_URL =
  'https://threejs.org/examples/models/gltf/MaterialsVariantsShoe/glTF/MaterialsVariantsShoe.gltf';

useGLTF.preload(MODEL_URL);

function Loader() {
  return (
    <Html center>
      <div className="flex h-16 w-16 items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/15 border-t-volt" />
      </div>
    </Html>
  );
}

const FEATURE_TARGETS = [
  { x: 0.25, y: 1.4, z: -0.1 },
  { x: -0.4, y: 2.6, z: 0.15 },
  { x: 0.35, y: 4.0, z: -0.2 },
];

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

// Drives shoe rotation/position based on scroll progress + the in-focus feature.
function useChoreography(groupRef) {
  const targetRot = useRef(new THREE.Euler(0, 0, 0));
  const tempEuler = useRef(new THREE.Euler(0, 0, 0));

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const p = progressRef.current;

    const heroFactor = 1 - clamp01(p / 0.18);
    const tumbleFactor =
      clamp01((p - 0.12) / 0.55) * (1 - clamp01((p - 0.78) / 0.18));
    const landingFactor = clamp01((p - 0.78) / 0.22);

    let tx = 0;
    let ty = 0;
    let tz = 0;

    const focus = featureFocusRef.current;
    if (focus >= 0 && focus < FEATURE_TARGETS.length && landingFactor < 0.05) {
      const f = FEATURE_TARGETS[focus];
      tx = f.x;
      ty = f.y;
      tz = f.z;
    }

    if (landingFactor > 0) {
      tx = THREE.MathUtils.lerp(tx, 0, landingFactor);
      ty = THREE.MathUtils.lerp(ty, -Math.PI / 7, landingFactor);
      tz = THREE.MathUtils.lerp(tz, 0, landingFactor);
    }

    targetRot.current.set(tx, ty, tz);

    const spinY = heroFactor * 1.2 + tumbleFactor * 0.8;
    const spinX = tumbleFactor * 0.9;
    const spinZ = tumbleFactor * 0.4;

    const e = tempEuler.current.copy(groupRef.current.rotation);
    e.y += delta * spinY * (1 - landingFactor);
    e.x += delta * spinX * (1 - landingFactor);
    e.z += delta * spinZ * (1 - landingFactor);

    const lerpAmt = 0.04 + landingFactor * 0.18;
    e.x = THREE.MathUtils.lerp(e.x, targetRot.current.x, lerpAmt);
    e.y = THREE.MathUtils.lerp(e.y, targetRot.current.y, lerpAmt);
    e.z = THREE.MathUtils.lerp(e.z, targetRot.current.z, lerpAmt);
    groupRef.current.rotation.copy(e);

    const float = Math.sin(t * 1.8) * 0.18 * (1 - landingFactor);
    const baseY = THREE.MathUtils.lerp(0.4, -0.45, landingFactor);
    groupRef.current.position.y = baseY + float;

    const drift = Math.sin(t * 0.7) * 0.15 * tumbleFactor;
    groupRef.current.position.x = drift;
  });
}

function GltfSneaker() {
  const groupRef = useRef();
  const gltf = useGLTF(MODEL_URL);

  const { scene, modelScale } = useMemo(() => {
    const cloned = gltf.scene.clone(true);
    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    cloned.position.sub(center);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const targetSize = 2.4;
    return { scene: cloned, modelScale: targetSize / maxDim };
  }, [gltf.scene]);

  useChoreography(groupRef);

  return (
    <group ref={groupRef} scale={modelScale}>
      <primitive object={scene} />
    </group>
  );
}

// Stylized procedural sneaker used when the GLTF can't be reached.
function ProceduralSneaker() {
  const groupRef = useRef();
  useChoreography(groupRef);

  const upperMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0e0e16',
        metalness: 0.4,
        roughness: 0.45,
      }),
    []
  );
  const accentMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#CCFF00',
        emissive: '#3d4a00',
        metalness: 0.3,
        roughness: 0.4,
      }),
    []
  );
  const soleMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#f4f4f4',
        metalness: 0.1,
        roughness: 0.7,
      }),
    []
  );
  const laceMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#FF00FF',
        emissive: '#3a0033',
        metalness: 0.2,
        roughness: 0.5,
      }),
    []
  );

  return (
    <group ref={groupRef} scale={1}>
      {/* Sole */}
      <mesh position={[0, -0.55, 0]} material={soleMat}>
        <boxGeometry args={[2.6, 0.32, 1.0]} />
      </mesh>
      <mesh position={[1.05, -0.5, 0]} material={soleMat}>
        <sphereGeometry args={[0.3, 24, 24]} />
      </mesh>
      <mesh position={[-1.05, -0.5, 0]} material={soleMat}>
        <sphereGeometry args={[0.3, 24, 24]} />
      </mesh>

      {/* Toe box */}
      <mesh position={[0.85, -0.18, 0]} material={upperMat}>
        <sphereGeometry args={[0.5, 32, 32]} />
      </mesh>

      {/* Mid upper */}
      <mesh position={[-0.05, -0.05, 0]} material={upperMat}>
        <boxGeometry args={[1.6, 0.7, 0.85]} />
      </mesh>

      {/* Heel collar */}
      <mesh position={[-0.95, 0.15, 0]} material={upperMat}>
        <sphereGeometry args={[0.55, 32, 32]} />
      </mesh>

      {/* Tongue */}
      <mesh position={[0.1, 0.32, 0]} rotation={[0, 0, 0.15]} material={accentMat}>
        <boxGeometry args={[0.7, 0.18, 0.7]} />
      </mesh>

      {/* Volt swoosh accent */}
      <mesh
        position={[-0.05, -0.1, 0.46]}
        rotation={[0, 0, -0.15]}
        material={accentMat}
      >
        <boxGeometry args={[1.4, 0.18, 0.04]} />
      </mesh>
      <mesh
        position={[-0.05, -0.1, -0.46]}
        rotation={[0, 0, -0.15]}
        material={accentMat}
      >
        <boxGeometry args={[1.4, 0.18, 0.04]} />
      </mesh>

      {/* Laces (magenta) */}
      {[0.0, 0.25, 0.5].map((x, i) => (
        <mesh key={i} position={[0.4 - x, 0.28, 0]} material={laceMat}>
          <torusGeometry args={[0.18, 0.04, 12, 32, Math.PI]} />
        </mesh>
      ))}
    </group>
  );
}

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    if (typeof console !== 'undefined') {
      console.warn('GLTF load failed, using procedural sneaker:', error?.message);
    }
  }
  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

function Particles({ count = 500 }) {
  const pointsRef = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#CCFF00'),
      new THREE.Color('#FF00FF'),
      new THREE.Color('#00FFFF'),
    ];
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      const c = palette[i % palette.length];
      col[i * 3 + 0] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.05;
    const p = progressRef.current;
    const heroFactor = 1 - clamp01(p / 0.35);
    pointsRef.current.material.opacity = 0.05 + 0.85 * heroFactor;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        depthWrite={false}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Pedestal() {
  const ringRef = useRef();
  const cylRef = useRef();

  useFrame(() => {
    if (!cylRef.current || !ringRef.current) return;
    const p = progressRef.current;
    const landingFactor = clamp01((p - 0.7) / 0.3);
    cylRef.current.material.opacity = landingFactor * 0.85;
    ringRef.current.material.opacity = landingFactor * 0.9;
    cylRef.current.scale.setScalar(0.6 + landingFactor * 0.4);
    ringRef.current.scale.setScalar(0.8 + landingFactor * 0.2);
  });

  return (
    <group position={[0, -1.0, 0]}>
      <mesh ref={cylRef} receiveShadow>
        <cylinderGeometry args={[1.4, 1.6, 0.18, 64]} />
        <meshStandardMaterial
          color="#0c0d18"
          metalness={0.6}
          roughness={0.35}
          transparent
          opacity={0}
        />
      </mesh>
      <mesh ref={ringRef} position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.42, 1.55, 64]} />
        <meshBasicMaterial
          color="#CCFF00"
          transparent
          opacity={0}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

export default function Canvas3D() {
  return (
    <div
      className="fixed inset-0 z-0"
      style={{ pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0.6, 5.5], fov: 38 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={[0, 0, 0]} />
        <fog attach="fog" args={['#05060a', 6, 14]} />

        <ambientLight intensity={0.45} />
        <directionalLight position={[3, 4, 4]} intensity={1.4} color="#ffffff" />
        <pointLight position={[-3, 2, 2]} intensity={1.6} color="#FF00FF" />
        <pointLight position={[3, -2, 2]} intensity={1.4} color="#00FFFF" />
        <pointLight position={[0, 3, -3]} intensity={1.2} color="#CCFF00" />

        <ModelErrorBoundary fallback={<ProceduralSneaker />}>
          <Suspense fallback={<Loader />}>
            <GltfSneaker />
          </Suspense>
        </ModelErrorBoundary>

        <Particles count={500} />
        <Pedestal />
        <ContactShadows
          position={[0, -0.92, 0]}
          opacity={0.55}
          scale={8}
          blur={2.5}
          far={3}
          color="#000000"
        />
        <Suspense fallback={null}>
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
