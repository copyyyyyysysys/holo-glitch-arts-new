import { useEffect, useRef, useState } from "react";

interface ShowcasePlayerProps {
  src?: string | null;
  poster?: string | null;
}

export const ShowcasePlayer = ({ src, poster }: ShowcasePlayerProps) => {
  const ref = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [, setLoaded] = useState(false);

  // Lazy: only mount video src on intersection
  const [shouldLoad, setShouldLoad] = useState(false);
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShouldLoad(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  if (!src) {
    return (
      <div
        ref={containerRef}
        className="relative aspect-video w-full bg-card border border-border overflow-hidden"
      >
        <div className="absolute inset-0 flex items-center justify-center font-pixel text-xs text-muted-foreground">
          NO SIGNAL
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="group relative aspect-video w-full bg-card border border-border overflow-hidden hover:border-primary/60 transition-colors duration-500"
      style={{ boxShadow: "0 30px 80px -30px hsl(var(--primary)/0.4)" }}
    >
      {shouldLoad && (
        <video
          ref={ref}
          src={src}
          poster={poster ?? undefined}
          preload="metadata"
          loop
          muted
          autoPlay
          playsInline
          onLoadedData={() => setLoaded(true)}
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.85)" }}
        />
      )}

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent pointer-events-none" />

      {/* Pixel corner accents */}
      <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary" />
      <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary" />
      <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary" />
      <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary" />
    </div>
  );
};

export default ShowcasePlayer;
