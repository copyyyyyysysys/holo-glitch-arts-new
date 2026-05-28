import { useState } from "react";
import logoMendes from "@/assets/mendes-motion-logo.png";

export const HeroLogo = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 10, y: px * 14 });
  };
  const onLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative w-full h-full grid place-items-center [perspective:1200px]"
    >
      {/* Pulsing red glow */}
      <div aria-hidden className="absolute inset-0 grid place-items-center pointer-events-none">
        <div className="w-[70%] h-[70%] bg-primary/35 blur-[120px] rounded-full animate-pulse-glow" />
      </div>

      <div
        className="relative animate-float will-change-transform transition-transform duration-300 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] max-w-full"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        <img
          src={logoMendes}
          alt="MENDES MOTION"
          loading="eager"
          decoding="async"
          width={520}
          height={520}
          className="block h-auto w-auto max-h-[420px] sm:max-h-[480px] lg:max-h-[560px] max-w-full object-contain drop-shadow-[0_0_50px_hsl(var(--primary)/0.55)]"
          style={{ transform: "translateZ(40px)", imageRendering: "auto" }}
        />
      </div>
    </div>
  );
};

export default HeroLogo;

