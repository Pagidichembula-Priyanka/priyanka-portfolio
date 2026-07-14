import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import CanvasLoader from "../Loader";

const Planet = ({ reduceMotion }) => {
  const groupRef = useRef();

  useFrame((_, delta) => {
    if (!reduceMotion && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.13;
    }
  });

  return (
    <Float speed={reduceMotion ? 0 : 1.2} rotationIntensity={0.12} floatIntensity={reduceMotion ? 0 : 0.35}>
      <group ref={groupRef} rotation={[0.08, 0.2, -0.12]}>
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[1.72, 96, 96]} />
          <meshStandardMaterial
            color="#1b1a4e"
            emissive="#172950"
            emissiveIntensity={0.42}
            roughness={0.62}
            metalness={0.12}
          />
        </mesh>
        <mesh scale={1.018}>
          <sphereGeometry args={[1.72, 32, 32]} />
          <meshBasicMaterial color="#4fd1c5" wireframe transparent opacity={0.16} />
        </mesh>
        <mesh rotation={[1.17, 0.08, 0.35]}>
          <torusGeometry args={[2.18, 0.035, 16, 180]} />
          <meshStandardMaterial color="#915eff" emissive="#915eff" emissiveIntensity={1.1} />
        </mesh>
        <mesh rotation={[1.0, -0.24, -0.25]}>
          <torusGeometry args={[2.02, 0.016, 12, 180]} />
          <meshStandardMaterial color="#4fd1c5" emissive="#4fd1c5" emissiveIntensity={1.2} />
        </mesh>
        {[
          [1.18, 0.82, 1.1],
          [-1.34, 0.36, 1.05],
          [0.35, -1.2, 1.18],
          [-0.7, 1.24, -0.92],
        ].map((position, index) => (
          <mesh key={position.join("-")} position={position} scale={0.055 + index * 0.008}>
            <sphereGeometry args={[1, 24, 24]} />
            <meshStandardMaterial color="#ffffff" emissive="#4fd1c5" emissiveIntensity={2.5} />
          </mesh>
        ))}
      </group>
    </Float>
  );
};

const EarthCanvas = () => {
  const reduceMotion = useReducedMotion();

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      frameloop="always"
      camera={{ position: [4, 2.1, 5.4], fov: 46 }}
      gl={{ antialias: true, alpha: true }}
      fallback={<div className="flex h-full items-center justify-center text-secondary">3D planet unavailable.</div>}
    >
      <Suspense fallback={<CanvasLoader />}>
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 6, 3]} intensity={2.1} />
        <pointLight position={[-4, -1, 2]} intensity={4} color="#915eff" />
        <pointLight position={[3, 1, 4]} intensity={2.5} color="#4fd1c5" />
        <Planet reduceMotion={reduceMotion} />
        <Stars radius={8} depth={30} count={1200} factor={2.2} saturation={0} fade speed={0.35} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!reduceMotion}
          autoRotateSpeed={0.35}
          minPolarAngle={Math.PI / 2.4}
          maxPolarAngle={Math.PI / 1.75}
        />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;
