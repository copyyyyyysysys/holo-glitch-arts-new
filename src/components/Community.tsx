import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import Button8bit from "@/components/ui/button-8bit";
import { DISCORD_URL } from "@/lib/whatsapp";
import communityArt from "@/assets/community-mendes-motion.png";

export const Community = () => {
  const { i18n } = useTranslation();
  const isEN = i18n.language?.startsWith("en");

  return (
    <section id="community" className="relative py-24 sm:py-32 overflow-hidden">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[36rem] h-[36rem] bg-primary/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[28rem] h-[28rem] bg-primary/5 blur-[120px] rounded-full" />
      </div>

      <div className="container relative">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-6 flex items-center gap-3"
        >
          <span className="w-8 h-px bg-primary" />
          {isEN ? "— COMMUNITY" : "— COMUNIDADE"}
        </motion.p>

        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative group grid lg:grid-cols-2 gap-8 lg:gap-14 items-center bg-gradient-to-br from-card/80 to-background/40 border border-border p-6 sm:p-10 backdrop-blur-sm overflow-hidden"
        >
          <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 bg-primary/10 blur-[120px] rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-700" />

          <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square w-full overflow-hidden bg-gradient-to-br from-primary/15 via-background to-background flex items-center justify-center">
            {/* Glow layers */}
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.45),transparent_65%)]" />
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.25),transparent_75%)] animate-pulse-glow" />
            {/* Pixel grid backdrop */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* BASE STUDIO logo as the dominant element */}
            <motion.img
              src={communityArt}
              alt="MENDES MOTION — Comunidade"
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-[92%] h-auto max-w-[520px] object-contain drop-shadow-[0_0_55px_hsl(var(--primary)/0.85)] transition-transform duration-700 group-hover:scale-[1.04]"
            />

            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-foreground text-background font-pixel text-[10px] tracking-wider px-3 py-2 shadow-[6px_6px_0_hsl(var(--primary))] z-20">
              # COMUNIDADE
            </span>
          </div>

          <div>
            <h3 className="font-pixel text-2xl sm:text-3xl text-foreground mb-2">
              {isEN ? "Join the Community" : "Entre na Comunidade"}
            </h3>
            <div className="w-16 h-1 bg-primary mb-6" />
            <p className="font-display text-base text-muted-foreground leading-relaxed mb-6">
              {isEN
                ? "This is where I teach editing, share exclusive content, and where you can see real feedback before booking a project with me."
                : "Aqui eu ensino edição, compartilho conteúdo exclusivo e você pode ver feedbacks reais antes de fechar comigo."}
            </p>

            <ul className="space-y-2 mb-8">
              {(isEN
                ? ["Editing classes & tips", "Real feedback", "Networking", "Direct support"]
                : ["Aulas e dicas de edição", "Feedbacks reais", "Networking", "Suporte direto"]
              ).map((h) => (
                <li key={h} className="flex items-center gap-3 font-display text-sm text-foreground/90">
                  <span className="w-1.5 h-1.5 bg-primary" />
                  {h}
                </li>
              ))}
            </ul>

            <Button8bit
              as="a"
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              iconRight={<ArrowUpRight size={16} />}
              data-cursor="link"
            >
              {isEN ? "Join the community" : "Entrar na comunidade"}
            </Button8bit>
          </div>
        </motion.article>
      </div>
    </section>
  );
};

export default Community;
