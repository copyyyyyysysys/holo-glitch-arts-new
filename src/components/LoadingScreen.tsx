import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onDone: () => void;
}

const ASSETS = ["/contact-bg.gif"];

export const LoadingScreen = ({ onDone }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let mounted = true;
    let ticker: number;

    // Fake-but-real progress: load assets and tick
    const start = performance.now();
    const minDuration = 1100; // min visible time
    const maxDuration = 2400;

    const tick = () => {
      if (!mounted) return;
      const elapsed = performance.now() - start;
      const target = Math.min(95, (elapsed / maxDuration) * 100);
      setProgress((p) => (p < target ? p + Math.max(0.5, (target - p) * 0.08) : p));
      ticker = requestAnimationFrame(tick);
    };
    ticker = requestAnimationFrame(tick);

    // Preload assets
    Promise.all(
      ASSETS.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = img.onerror = () => resolve();
            img.src = src;
          }),
      ),
    ).then(() => {
      if (!mounted) return;
      const remaining = Math.max(0, minDuration - (performance.now() - start));
      setTimeout(() => {
        if (!mounted) return;
        setProgress(100);
        setTimeout(() => {
          setExiting(true);
          setTimeout(onDone, 520);
        }, 220);
      }, remaining);
    });

    return () => {
      mounted = false;
      cancelAnimationFrame(ticker);
    };
  }, [onDone]);

  const segments = 20;
  const filled = Math.round((progress / 100) * segments);

  return (
    <div
      className={[
        "fixed inset-0 z-[2000] grid place-items-center bg-background scanlines",
        "transition-opacity duration-500",
        exiting ? "opacity-0 pointer-events-none" : "opacity-100",
      ].join(" ")}
      aria-hidden={exiting}
    >
      <div className="w-[88%] max-w-md text-center">
        <p className="font-pixel text-primary text-[10px] sm:text-xs tracking-[0.3em] mb-4 glow-text">
          MENDES <span className="text-foreground">/</span> MOTION
        </p>
        <p className="font-pixel text-foreground text-[11px] sm:text-sm mb-6 glitch" data-text="LOADING...">
          LOADING<span className="animate-blink">_</span>
        </p>

        {/* 8-bit progress bar */}
        <div className="flex justify-between gap-[3px] p-[3px] border-2 border-primary bg-card mb-3">
          {Array.from({ length: segments }).map((_, i) => (
            <span
              key={i}
              className={[
                "h-4 sm:h-5 flex-1 transition-colors duration-150",
                i < filled ? "bg-primary shadow-[0_0_8px_hsl(var(--primary))]" : "bg-background/50",
              ].join(" ")}
            />
          ))}
        </div>

        <p className="font-pixel text-muted-foreground text-[9px] tracking-widest tabular-nums">
          {Math.floor(progress).toString().padStart(3, "0")}%
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;
