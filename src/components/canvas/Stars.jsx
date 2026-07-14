import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PointMaterial, Points } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";

const createStarField = (count = 2600, radius = 1.35) => {
  let seed = 72491;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const positions = new Float32Array(count * 3);

  for (let index = 0; index < count; index += 1) {
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(2 * random() - 1);
    const distance = radius * Math.cbrt(random());

    positions[index * 3] = distance * Math.sin(phi) * Math.cos(theta);
    positions[index * 3 + 1] = distance * Math.sin(phi) * Math.sin(theta);
    positions[index * 3 + 2] = distance * Math.cos(phi);
  }

  return positions;
};

const StarField = ({ reduceMotion }) => {
  const pointsRef = useRef();
  const positions = useMemo(() => createStarField(), []);

  useFrame((_, delta) => {
    if (!reduceMotion && pointsRef.current) {
      pointsRef.current.rotation.x -= delta * 0.018;
      pointsRef.current.rotation.y -= delta * 0.026;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={pointsRef} positions={positions} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#f2f0ff"
          size={0.0023}
          sizeAttenuation
          depthWrite={false}
          opacity={0.9}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 1.25]} gl={{ alpha: true }}>
        <Suspense fallback={null}>
          <StarField reduceMotion={reduceMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default StarsCanvas;
