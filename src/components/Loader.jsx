import { Html, useProgress } from "@react-three/drei";

const CanvasLoader = () => {
  const { progress } = useProgress();

  return (
    <Html as="div" center>
      <div className="canvas-loader" role="status" aria-live="polite">
        <span className="loader-ring" aria-hidden="true" />
        <span>{Math.round(progress)}%</span>
      </div>
    </Html>
  );
};

export default CanvasLoader;
