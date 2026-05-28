import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * 8-bit pixel cursor (desktop only). Disabled on touch / coarse pointers.
 * Portaled to document.body so it escapes any transformed ancestor (Lenis, framer-motion, etc.)
 * and stays glued to the real mouse position regardless of scroll.
 */
export const PixelCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<"default" | "link" | "video">("default");
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const small = window.matchMedia("(max-width: 768px)").matches;
    if (coarse || small) return;
    setEnabled(true);
    document.documentElement.classList.add("has-pixel-cursor");

    let raf = 0;
    let tx = 0, ty = 0, rx = 0, ry = 0;
    let mx = 0, my = 0;
    let initialized = false;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!initialized) {
        tx = rx = mx;
        ty = ry = my;
        initialized = true;
      }
      setHidden(false);
      const target = e.target as HTMLElement | null;
      const v = target?.closest?.("[data-cursor]")?.getAttribute("data-cursor");
      setVariant(v === "video" ? "video" : v === "link" ? "link" : "default");
    };
    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);
    const onDown = () => {
      if (dotRef.current) dotRef.current.style.transform += " scale(0.7)";
    };

    const tick = () => {
      // Dot follows tightly, ring lags slightly
      tx += (mx - tx) * 0.6;
      ty += (my - ty) * 0.6;
      rx += (mx - rx) * 0.22;
      ry += (my - ry) * 0.22;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tx - 5}px, ${ty - 5}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("mousedown", onDown);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mousedown", onDown);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-pixel-cursor");
    };
  }, []);

  if (!enabled || typeof document === "undefined") return null;

  const ringSize =
    variant === "video" ? "w-16 h-16" : variant === "link" ? "w-12 h-12" : "w-9 h-9";

  const ringColor =
    variant === "video"
      ? "border-primary shadow-[0_0_20px_hsl(var(--primary))]"
      : "border-primary shadow-[0_0_12px_hsl(var(--primary)/0.55)]";

  return createPortal(
    <>
      {/* Outer pixel ring (lags, scales on hover) */}
      <div
        ref={ringRef}
        aria-hidden
        className={[
          "fixed top-0 left-0 z-[2147483646] pointer-events-none",
          "transition-[width,height,opacity] duration-150 ease-out",
          ringSize,
          hidden ? "opacity-0" : "opacity-100",
        ].join(" ")}
        style={{ imageRendering: "pixelated", willChange: "transform" }}
      >
        <div className={`w-full h-full border-2 ${ringColor}`} />
      </div>

      {/* Inner pixel dot (tight follow) */}
      <div
        ref={dotRef}
        aria-hidden
        className={[
          "fixed top-0 left-0 z-[2147483647] pointer-events-none w-[10px] h-[10px] bg-primary",
          "shadow-[0_0_10px_hsl(var(--primary))]",
          hidden ? "opacity-0" : "opacity-100",
        ].join(" ")}
        style={{ imageRendering: "pixelated", willChange: "transform" }}
      />
    </>,
    document.body,
  );
};

export default PixelCursor;
