import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  br: {
    translation: {
      
      nav: { home: "Home", about: "Sobre", work: "Trabalho", community: "Comunidade", contact: "Contato", cta: "Fechar projeto" },
      hero: {
        kicker: "— Portfólio 2026",
        title1: "MENDES",
        title2: "MOTION",
        role: "EDITOR · MENDES",
        tagline: "Motion graphics, edits e narrativas visuais que prendem do primeiro frame.",
        ctaPrimary: "Ver trabalhos",
        ctaSecondary: "Iniciar projeto",
        scroll: "ROLAR",
      },
    },
  },
  en: {
    translation: {
      nav: { home: "Home", about: "About", work: "Work", community: "Community", contact: "Contact", cta: "Close a project" },
      hero: {
        kicker: "— Portfolio 2026",
        title1: "MENDES",
        title2: "MOTION",
        role: "EDITOR · MENDES",
        tagline: "Motion graphics, edits and visual narratives that grab from the first frame.",
        ctaPrimary: "View work",
        ctaSecondary: "Start a project",
        scroll: "SCROLL",
      },
    },
  },
};

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: (typeof window !== "undefined" && localStorage.getItem("lang")) || "br",
    fallbackLng: "br",
    interpolation: { escapeValue: false },
  });
}

export default i18n;
