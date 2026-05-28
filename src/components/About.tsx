import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import CountUp from "@/components/CountUp";
import ShowcasePlayer from "@/components/ShowcasePlayer";
import Button8bit from "@/components/ui/button-8bit";
import { ABOUT, STATS } from "@/data/site";
import { WHATSAPP_URL } from "@/lib/whatsapp";

export const About = () => {
  const { i18n } = useTranslation();
  const isEN = i18n.language?.startsWith("en");
  const about = ABOUT;
  const stats = STATS;

  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-12 flex items-center gap-3"
        >
          <span className="w-8 h-px bg-primary" />
          {about.kicker}
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="font-pixel text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-8"
            >
              <span className="block text-foreground">{about.title}</span>
              <span className="block text-gradient-red glow-text">{about.highlight}</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-base sm:text-lg text-muted-foreground leading-relaxed mb-6 max-w-xl"
            >
              {about.body}
            </motion.p>

            {about.secondary && (
              <p className="font-display text-base sm:text-lg text-muted-foreground/80 leading-relaxed max-w-xl">
                {about.secondary}
              </p>
            )}

            {about.tools.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-8">
                {about.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-display text-[11px] uppercase tracking-[0.2em] text-muted-foreground border border-border px-3 py-1.5 hover:border-primary hover:text-primary transition-colors duration-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
          >
            <ShowcasePlayer src={about.video_url} poster={about.thumbnail_url} />
          </motion.div>
        </div>

        {stats.length > 0 && (
          <div className="mt-20 sm:mt-28 grid grid-cols-1 sm:grid-cols-3 gap-px bg-border border border-border">
            {stats.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative bg-background p-8 sm:p-10 group hover:bg-card transition-colors duration-500 overflow-hidden"
              >
                <span aria-hidden className="absolute -inset-1 -z-0 bg-primary/15 blur-3xl opacity-40 group-hover:opacity-80 transition-opacity duration-700 animate-pulse-glow" />
                <p className="relative font-pixel text-4xl sm:text-5xl text-gradient-red glow-text mb-3">
                  <CountUp end={s.value} suffix={s.suffix} />
                </p>
                <p className="relative font-display text-[11px] uppercase tracking-[0.25em] text-muted-foreground group-hover:text-foreground transition-colors">
                  {isEN ? s.label_en : s.label}
                </p>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mt-20 sm:mt-32"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-10">
            <p className="font-display text-lg sm:text-2xl text-foreground/90 max-w-xl leading-snug">
              {isEN
                ? "Ready to take your content to the next level?"
                : "Pronto para levar seu conteúdo ao próximo nível?"}
            </p>
            <Button8bit
              as="a"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
              iconRight={<ArrowRight size={18} />}
              data-cursor="link"
            >
              {isEN ? "Close a project" : "Fechar projeto"}
            </Button8bit>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
