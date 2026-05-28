import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface VideoCardProps {
  title: string;
  client?: string | null;
  url: string;
  thumbnail?: string | null;
  index: number;
  orientation?: "vertical" | "horizontal";
  eager?: boolean;
  onOpen?: () => void;
}

export const VideoCard = ({
  title,
  client,
  url,
  thumbnail,
  index,
  orientation = "vertical",
  eager = false,
  onOpen,
}: VideoCardProps) => {
  const ref = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [muted, setMuted] = useState(true);
  const [shouldLoad, setShouldLoad] = useState(eager);
  const [inView, setInView] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShouldLoad(true);
            setInView(true);
          } else {
            setInView(false);
          }
        });
      },
      { threshold: 0.25, rootMargin: "150px" },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [inView, shouldLoad]);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) v.play().catch(() => {});
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onClick={onOpen}
      data-cursor="video"
      className={cn(
        "group relative w-full overflow-hidden bg-card border border-border hover:border-primary cursor-pointer hover:shadow-[0_0_40px_hsl(var(--primary)/0.4)]",
        "transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]",
        orientation === "vertical" ? "aspect-[9/16] max-h-[640px] mx-auto" : "aspect-video",
      )}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {shouldLoad ? (
        <video
          ref={ref}
          src={url}
          poster={thumbnail ?? undefined}
          preload={eager ? "auto" : "metadata"}
          loop
          autoPlay
          muted={muted}
          playsInline
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-card to-muted animate-pulse" />
      )}

      {/* Subtle hover darken overlay */}
      <div
        className={cn(
          "absolute inset-0 pointer-events-none transition-opacity duration-500",
          hovering ? "bg-black/20 opacity-100" : "opacity-0",
        )}
      />

      {/* Sound + expand controls (no titles) */}
      <div className="absolute bottom-3 right-3 flex items-center gap-2 pointer-events-auto">
        <button
          onClick={toggleSound}
          className="shrink-0 w-9 h-9 grid place-items-center bg-background/70 backdrop-blur border border-border text-foreground hover:border-primary hover:text-primary transition-colors opacity-0 group-hover:opacity-100"
          aria-label={muted ? "Ativar som" : "Silenciar"}
        >
          {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
        <span className="shrink-0 w-9 h-9 grid place-items-center bg-background/70 backdrop-blur border border-border text-foreground opacity-0 group-hover:opacity-100">
          <Maximize2 size={14} />
        </span>
      </div>

      {/* Pixel corner accents */}
      <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* sr-only title for accessibility */}
      <span className="sr-only">{client ? `${client} — ` : ""}{title}</span>
    </div>
  );
};

export default VideoCard;
