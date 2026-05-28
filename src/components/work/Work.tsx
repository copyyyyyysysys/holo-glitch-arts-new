import { motion } from "framer-motion";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import VideoCard from "./VideoCard";
import VideoModal from "./VideoModal";
import { VIDEOS, type StaticVideo } from "@/data/site";

export const Work = () => {
  const { i18n } = useTranslation();
  const isEN = i18n.language?.startsWith("en");
  const [openVideo, setOpenVideo] = useState<StaticVideo | null>(null);

  return (
    <section id="work" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative">
        <div className="text-center mb-12 sm:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4 inline-flex items-center gap-3"
          >
            <span className="w-8 h-px bg-primary" />
            {isEN ? "— WORK" : "— TRABALHO"}
            <span className="w-8 h-px bg-primary" />
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-pixel text-3xl sm:text-4xl lg:text-5xl text-foreground"
          >
            <span className="text-gradient-red glow-text">PORTFÓLIO</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-[11px] uppercase tracking-[0.3em] text-muted-foreground mt-4"
          >
            Motion Design
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {VIDEOS.map((v, i) => (
            <VideoCard
              key={v.id}
              title={v.title}
              client={v.client}
              url={v.url}
              thumbnail={v.thumbnail_url}
              index={i}
              orientation="vertical"
              eager={i === 0}
              onOpen={() => setOpenVideo(v)}
            />
          ))}
        </motion.div>
      </div>

      <VideoModal
        open={!!openVideo}
        url={openVideo?.url ?? ""}
        title={openVideo?.title}
        client={openVideo?.client}
        orientation="vertical"
        onClose={() => setOpenVideo(null)}
      />
    </section>
  );
};

export default Work;
