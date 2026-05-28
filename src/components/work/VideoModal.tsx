import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface VideoModalProps {
  open: boolean;
  url: string;
  title?: string;
  client?: string | null;
  orientation?: "vertical" | "horizontal";
  onClose: () => void;
}

export const VideoModal = ({ open, url, title, client, orientation = "horizontal", onClose }: VideoModalProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  // ESC to close + scroll lock
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-xl"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          {/* Close */}
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 grid place-items-center bg-card/80 border border-border text-foreground hover:text-primary hover:border-primary transition-colors z-10"
          >
            <X size={18} />
          </button>

          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={
              orientation === "vertical"
                ? "relative h-[88vh] aspect-[9/16] max-w-full bg-black shadow-[0_0_80px_hsl(var(--primary)/0.35)] border border-primary/30"
                : "relative w-full max-w-6xl aspect-video bg-black shadow-[0_0_80px_hsl(var(--primary)/0.35)] border border-primary/30"
            }
          >
            <video
              ref={videoRef}
              src={url}
              autoPlay
              controls
              playsInline
              className="w-full h-full object-contain bg-black"
            />

            {(title || client) && (
              <div className="absolute -bottom-12 left-0 right-0 text-center pointer-events-none">
                {client && (
                  <p className="font-pixel text-[10px] text-primary tracking-widest uppercase mb-1">
                    {client}
                  </p>
                )}
                {title && <p className="font-display text-sm text-foreground/80">{title}</p>}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default VideoModal;
