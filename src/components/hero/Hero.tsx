import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowRight, Play, ArrowDown } from "lucide-react";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";
import StripesBackground from "./StripesBackground";
import HeroLogo from "./HeroLogo";
import Button8bit from "@/components/ui/button-8bit";
import { WHATSAPP_URL } from "@/lib/whatsapp";

export const Hero = () => {
  const { t } = useTranslation();
  const tier = useDeviceCapability();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (tier === "low") return;
    const onMove = (e: MouseEvent) => {
      setParallax({
        x: (e.clientX / window.innerWidth - 0.5) * 14,
        y: (e.clientY / window.innerHeight - 0.5) * 10,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [tier]);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex items-center pt-24 scanlines"
    >
      <StripesBackground lowPower={tier === "low"} />

      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[80vw] h-[60vh] bg-primary/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" />

      <div className="container relative z-10 grid lg:grid-cols-12 gap-10 items-center">
        {/* Left: text */}
        <motion.div
          className="lg:col-span-7"
          style={{ transform: `translate3d(${parallax.x * -1}px, ${parallax.y * -1}px, 0)` }}
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-6 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-primary" />
            {t("hero.kicker")}
          </motion.p>

          <h1 className="font-pixel leading-[1] text-foreground mb-6">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="block text-[14vw] sm:text-[10vw] lg:text-[7.5vw] hero-pixel-shadow"
            >
              {t("hero.title1")}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="block text-[14vw] sm:text-[10vw] lg:text-[7.5vw] text-gradient-red hero-glow"
            >
              {t("hero.title2")}
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="font-pixel text-[10px] sm:text-xs text-primary tracking-widest">
              {t("hero.role")}
            </span>
            <span className="w-1.5 h-1.5 bg-primary animate-blink" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="font-display text-base sm:text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed"
          >
            {t("hero.tagline")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex flex-wrap gap-4"
          >
            <Button8bit
              as="a"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
              iconRight={<ArrowRight size={16} />}
              data-cursor="link"
            >
              {t("hero.ctaSecondary")}
            </Button8bit>
            <Button8bit
              as="a"
              href="#work"
              variant="ghost"
              size="md"
              iconLeft={<Play size={14} />}
              data-cursor="link"
            >
              {t("hero.ctaPrimary")}
            </Button8bit>
          </motion.div>
        </motion.div>

        {/* Right: Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="lg:col-span-5 h-[300px] sm:h-[420px] lg:h-[520px] relative"
          style={{ transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` }}
        >
          <HeroLogo />
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
      >
        <span className="font-pixel text-[9px] tracking-widest">{t("hero.scroll")}</span>
        <ArrowDown size={14} className="animate-bounce text-primary" />
      </a>
    </section>
  );
};

export default Hero;
