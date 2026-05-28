import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowRight, Instagram, MessageCircle } from "lucide-react";
import { DISCORD_URL, WHATSAPP_URL } from "@/lib/whatsapp";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";
import Button8bit from "@/components/ui/button-8bit";

const ContactScene = lazy(() => import("@/components/contact/ContactScene"));

export const Contact = () => {
  const { i18n } = useTranslation();
  const isEN = i18n.language?.startsWith("en");
  const tier = useDeviceCapability();

  const t = {
    kicker: isEN ? "— CONTACT" : "— CONTATO",
    title1: isEN ? "Let's build" : "Vamos combinar",
    title2: isEN ? "something" : "algo",
    title3: isEN ? "epic." : "épico.",
    sub: isEN
      ? "Got a project, an idea, or just want to chat? Hit me up on WhatsApp — I reply fast."
      : "Tem um projeto, uma ideia ou só quer trocar uma ideia? Me chama no WhatsApp — eu respondo rápido.",
    cta: isEN ? "Close project" : "Fechar projeto",
    side: isEN ? "// DIRECT TO WHATSAPP" : "// DIRETO NO WHATSAPP",
    sideTitle: isEN ? "One click. No friction." : "Um clique. Sem fricção.",
    sideSub: isEN
      ? "Skip the form. Talk to Mendes now and let's get your project rolling."
      : "Esquece formulário. Fala com Mendes agora e bora colocar seu projeto pra rodar.",
  };

  const socials = [
    { icon: MessageCircle, label: "WhatsApp", href: WHATSAPP_URL },
    { icon: MessageCircle, label: "Discord", href: DISCORD_URL },
    { icon: Instagram, label: "Instagram", href: "#" },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 sm:py-32 px-5 sm:px-12 lg:px-20 bg-background"
    >
      {/* 3D scene background (desktop only) */}
      {tier === "high" && (
        <div className="absolute inset-0 z-0">
          <Suspense fallback={null}>
            <ContactScene />
          </Suspense>
        </div>
      )}

      {/* Mobile fallback static gradient */}
      {tier !== "high" && (
        <div
          aria-hidden
          className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_30%_30%,hsl(var(--primary)/0.25),transparent_60%),radial-gradient(circle_at_80%_70%,hsl(var(--primary)/0.18),transparent_55%)]"
        />
      )}

      {/* Cinematic overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-background/40 via-background/55 to-background/85" />
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_25%,hsl(var(--background))_95%)]" />

      <div className="relative z-[2] container grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* LEFT */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-8 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-primary" />
            {t.kicker}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-pixel text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-8"
          >
            <span className="block text-foreground">{t.title1}</span>
            <span className="block text-foreground">{t.title2}</span>
            <span className="block text-gradient-red glow-text">{t.title3}</span>
          </motion.h2>

          <p className="font-display text-base sm:text-lg text-foreground/80 max-w-md mb-10 leading-relaxed">
            {t.sub}
          </p>

          <ul className="space-y-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="inline-flex items-center gap-3 font-display text-sm text-foreground/70 hover:text-primary hover:translate-x-1.5 transition-all duration-300"
                >
                  <span className="w-9 h-9 grid place-items-center border border-border/60 transition-all">
                    <Icon size={14} />
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT — clean 8bit CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <p className="font-pixel text-[10px] text-primary tracking-[0.3em] mb-5">
            {t.side}
          </p>
          <h3 className="font-pixel text-3xl sm:text-4xl text-foreground mb-5 leading-tight">
            {t.sideTitle}
          </h3>
          <p className="font-display text-sm sm:text-base text-foreground/70 mb-10 leading-relaxed max-w-md">
            {t.sideSub}
          </p>

          <Button8bit
            as="a"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="lg"
            iconRight={<ArrowRight size={16} />}
            data-cursor="link"
          >
            {t.cta}
          </Button8bit>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
