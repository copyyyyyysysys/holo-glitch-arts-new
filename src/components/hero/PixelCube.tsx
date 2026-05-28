import { Suspense, lazy } from "react";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";

const Scene = lazy(() => import("./PixelCubeScene"));

export const PixelCube = () => {
  const tier = useDeviceCapability();

  // Fallback: pixel-art emoji frame for low tier / no WebGL
  if (tier === "low") {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative animate-float">
          <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full" />
          <div className="relative w-40 h-40 sm:w-56 sm:h-56 grid place-items-center font-pixel text-primary text-7xl sm:text-8xl pixel-shadow border-2 border-primary/40 bg-card/60">
            8B
          </div>
        </div>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-16 h-16 border-2 border-primary border-t-transparent animate-spin" />
        </div>
      }
    >
      <Scene />
    </Suspense>
  );
};

export default PixelCube;
