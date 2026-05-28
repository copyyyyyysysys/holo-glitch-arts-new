import { Suspense, lazy, useEffect, useState } from "react";
import "@/i18n";
import Navbar from "@/components/Navbar";
import Hero from "@/components/hero/Hero";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import LoadingScreen from "@/components/LoadingScreen";
import PixelCursor from "@/components/PixelCursor";

const About = lazy(() => import("@/components/About"));
const Work = lazy(() => import("@/components/work/Work"));
const Community = lazy(() => import("@/components/Community"));
const Contact = lazy(() => import("@/components/Contact"));

const SectionFallback = () => (
  <div className="container py-32">
    <div className="h-6 w-32 bg-muted/40 animate-pulse" />
  </div>
);

const Index = () => {
  const [loaded, setLoaded] = useState(() => {
    if (typeof sessionStorage === "undefined") return false;
    return sessionStorage.getItem("mm_loaded") === "1";
  });

  useEffect(() => {
    document.title = "MENDES MOTION — Editor de Vídeo & Motion Design";
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 768px)").matches;
    if (reduce || small) return;

    let raf = 0;
    let lenis: any;
    let cancelled = false;
    (async () => {
      const Lenis = (await import("lenis")).default;
      if (cancelled) return;
      lenis = new Lenis({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      const loop = (time: number) => {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      lenis?.destroy?.();
    };
  }, [loaded]);

  const handleDone = () => {
    sessionStorage.setItem("mm_loaded", "1");
    setLoaded(true);
  };

  return (
    <>
      {!loaded && <LoadingScreen onDone={handleDone} />}

      <main
        className={[
          "relative min-h-screen bg-background text-foreground overflow-x-hidden",
          loaded ? "animate-fade-in" : "opacity-0 pointer-events-none",
        ].join(" ")}
      >
        <Navbar />
        <Hero />

        <Suspense fallback={<SectionFallback />}>
          <About />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Work />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Community />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>

        <footer className="relative border-t border-border/40 py-10 mt-10">
          <div className="container flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="font-pixel text-[10px] text-muted-foreground tracking-widest">
              © {new Date().getFullYear()} MENDES MOTION
            </p>
            <p className="font-display text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              Editor · Mendes
            </p>
          </div>
        </footer>

        <FloatingWhatsApp />
        <PixelCursor />
      </main>
    </>
  );
};

export default Index;
