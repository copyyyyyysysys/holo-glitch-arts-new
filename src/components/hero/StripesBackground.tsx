import { useEffect, useRef } from "react";

/**
 * Lightweight wavy stripes background using 2D canvas.
 * Cheap, no WebGL deps, respects reduced motion / low tier.
 */
export const StripesBackground = ({ lowPower = false }: { lowPower?: boolean }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 1.5);

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const targetFps = lowPower ? 24 : 50;
    const frameInterval = 1000 / targetFps;
    let last = performance.now();

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (now - last < frameInterval) return;
      last = now;

      const t = now * 0.0004;
      ctx.clearRect(0, 0, w, h);

      // Subtle vignette base
      const grd = ctx.createRadialGradient(w / 2, h * 0.4, 0, w / 2, h * 0.5, Math.max(w, h));
      grd.addColorStop(0, "rgba(255,42,42,0.10)");
      grd.addColorStop(0.6, "rgba(0,0,0,0)");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, w, h);

      const stripeCount = lowPower ? 14 : 22;
      const spacing = w / stripeCount;
      const amp = Math.min(60, w * 0.06);
      ctx.lineCap = "round";

      for (let i = 0; i < stripeCount; i++) {
        const x0 = i * spacing + spacing / 2;
        const phase = i * 0.4 + t * 2;
        ctx.beginPath();
        const segments = lowPower ? 18 : 36;
        for (let s = 0; s <= segments; s++) {
          const y = (s / segments) * h;
          const wave = Math.sin(phase + y * 0.006) * amp;
          const x = x0 + wave;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const alpha = 0.04 + (i % 3 === 0 ? 0.05 : 0);
        ctx.strokeStyle = `rgba(255, 42, 42, ${alpha})`;
        ctx.lineWidth = i % 4 === 0 ? 2 : 1;
        ctx.stroke();
      }
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [lowPower]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};

export default StripesBackground;
