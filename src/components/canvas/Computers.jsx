import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  PresentationControls,
  RoundedBox,
} from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import CanvasLoader from "../Loader";
import useMediaQuery from "../../hooks/useMediaQuery";

const Monitor = ({ position, rotation = [0, 0, 0] }) => {
  const screenRef = useRef();

  useFrame(({ clock }) => {
    if (screenRef.current) {
      screenRef.current.material.emissiveIntensity = 0.65 + Math.sin(clock.elapsedTime * 1.3) * 0.12;
    }
  });

  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={[2.45, 1.45, 0.12]} radius={0.08} smoothness={4}>
        <meshStandardMaterial color="#171329" metalness={0.55} roughness={0.28} />
      </RoundedBox>
      <RoundedBox ref={screenRef} args={[2.16, 1.18, 0.04]} position={[0, 0, 0.075]} radius={0.06} smoothness={4}>
        <meshStandardMaterial
          color="#1d1741"
          emissive="#7048d8"
          emissiveIntensity={0.7}
          roughness={0.32}
        />
      </RoundedBox>
      <mesh position={[-0.38, 0.15, 0.11]}>
        <boxGeometry args={[0.95, 0.06, 0.015]} />
        <meshStandardMaterial color="#4fd1c5" emissive="#4fd1c5" emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[-0.58, -0.04, 0.11]}>
        <boxGeometry args={[0.55, 0.04, 0.015]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.7} />
      </mesh>
      <mesh position={[-0.42, -0.2, 0.11]}>
        <boxGeometry args={[0.88, 0.04, 0.015]} />
        <meshStandardMaterial color="#915eff" emissive="#915eff" emissiveIntensity={0.85} />
      </mesh>
      <mesh position={[0, -0.91, 0]}>
        <boxGeometry args={[0.16, 0.38, 0.12]} />
        <meshStandardMaterial color="#25203b" metalness={0.65} roughness={0.3} />
      </mesh>
      <RoundedBox args={[0.82, 0.1, 0.48]} position={[0, -1.12, 0.02]} radius={0.05} smoothness={4}>
        <meshStandardMaterial color="#25203b" metalness={0.65} roughness={0.3} />
      </RoundedBox>
    </group>
  );
};

const Workstation = ({ compact = false, reduceMotion = false }) => (
  <Float
    speed={reduceMotion ? 0 : 1.2}
    rotationIntensity={reduceMotion ? 0 : 0.18}
    floatIntensity={reduceMotion ? 0 : 0.28}
  >
    <group scale={compact ? 0.72 : 0.9} position={[0, compact ? -0.42 : -0.52, 0]} rotation={[0, -0.22, 0]}>
      <RoundedBox args={[4.6, 0.22, 2.35]} position={[0, -0.85, 0]} radius={0.1} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color="#2c234a" metalness={0.35} roughness={0.52} />
      </RoundedBox>

      {[-1.8, 1.8].map((x) =>
        [-0.78, 0.78].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, -1.75, z]} castShadow>
            <boxGeometry args={[0.18, 1.7, 0.18]} />
            <meshStandardMaterial color="#171329" metalness={0.55} roughness={0.36} />
          </mesh>
        )),
      )}

      <Monitor position={[-0.62, 0.05, 0.05]} rotation={[0, 0.06, 0]} />

      <group position={[1.35, -0.12, 0.22]} rotation={[0, -0.28, 0]}>
        <RoundedBox args={[1.35, 0.09, 0.92]} radius={0.06} smoothness={4} castShadow>
          <meshStandardMaterial color="#26203d" metalness={0.5} roughness={0.33} />
        </RoundedBox>
        <RoundedBox args={[1.28, 0.78, 0.08]} position={[0, 0.43, -0.4]} rotation={[-0.82, 0, 0]} radius={0.05} smoothness={4}>
          <meshStandardMaterial color="#19152d" metalness={0.5} roughness={0.3} />
        </RoundedBox>
        <RoundedBox args={[1.12, 0.62, 0.025]} position={[0, 0.44, -0.35]} rotation={[-0.82, 0, 0]} radius={0.04} smoothness={4}>
          <meshStandardMaterial color="#221a4c" emissive="#4fd1c5" emissiveIntensity={0.28} />
        </RoundedBox>
      </group>

      <RoundedBox args={[1.52, 0.08, 0.55]} position={[-0.65, -0.68, 0.6]} radius={0.05} smoothness={4} castShadow>
        <meshStandardMaterial color="#1c1830" metalness={0.45} roughness={0.4} />
      </RoundedBox>

      <mesh position={[0.85, -0.65, 0.62]} castShadow>
        <cylinderGeometry args={[0.16, 0.14, 0.34, 32]} />
        <meshStandardMaterial color="#915eff" metalness={0.28} roughness={0.34} />
      </mesh>
    </group>
  </Float>
);

const ComputersCanvas = () => {
  const compact = useMediaQuery("(max-width: 720px)");
  const reduceMotion = useReducedMotion();

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: compact ? [4.7, 2.6, 6.5] : [4.9, 2.8, 6.2], fov: compact ? 48 : 42 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      fallback={<div className="flex h-full items-center justify-center text-secondary">3D preview unavailable.</div>}
    >
      <Suspense fallback={<CanvasLoader />}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 7, 4]} intensity={1.6} castShadow />
        <pointLight position={[-4, 2, 2]} intensity={3.2} color="#915eff" />
        <pointLight position={[4, 1, 1]} intensity={2.2} color="#4fd1c5" />
        <PresentationControls
          global
          enabled={!reduceMotion}
          speed={1.15}
          zoom={0.9}
          rotation={[0.08, -0.1, 0]}
          polar={[-0.2, 0.2]}
          azimuth={[-0.55, 0.55]}
        >
          <Workstation compact={compact} reduceMotion={reduceMotion} />
        </PresentationControls>
        <ContactShadows position={[0, -2.58, 0]} opacity={0.48} scale={10} blur={2.8} far={5} />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
};

export default ComputersCanvas;
