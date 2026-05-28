// Static site content (no backend)

export interface StaticVideo {
  id: string;
  title: string;
  client: string | null;
  url: string;
  thumbnail_url: string | null;
  /** All videos are vertical 9:16 motion graphics. */
  orientation?: "vertical" | "horizontal";
}

export const VIDEOS: StaticVideo[] = [
  { id: "0", title: "Ereemby", client: "EREEMBY", url: "/videos/ereemby.mp4", thumbnail_url: null, orientation: "vertical" },
  { id: "4", title: "Scale Keys", client: "SCALEKEYS", url: "/videos/scalekeys.mp4", thumbnail_url: null, orientation: "vertical" },
  { id: "2", title: "JP Store", client: "JP STORE", url: "/videos/jpstore.mp4", thumbnail_url: null, orientation: "vertical" },
  { id: "3", title: "Megablox", client: "MEGABLOX", url: "/videos/megablox.mp4", thumbnail_url: null, orientation: "vertical" },
  { id: "1", title: "Guit", client: "GUIT", url: "/videos/guit.mp4", thumbnail_url: null, orientation: "vertical" },
];

export interface AboutContent {
  kicker: string;
  title: string;
  highlight: string;
  body: string;
  secondary: string;
  video_url: string;
  thumbnail_url: string | null;
  tools: string[];
}

export const ABOUT: AboutContent = {
  kicker: "— SOBRE MIM",
  title: "Criando artes",
  highlight: "em vídeo.",
  body: "Editor de vídeo especializado em motion graphics, edits dinâmicos e narrativas visuais que prendem do primeiro frame.",
  secondary: "Trabalho com criadores e marcas que querem se destacar com conteúdo que comunica e converte.",
  video_url: "/videos/showcase.mp4",
  thumbnail_url: null,
  tools: ["After Effects", "Premiere Pro", "Photoshop", "Illustrator"],
};

export interface Stat {
  id: string;
  label: string;
  label_en: string;
  value: number;
  suffix: string;
}

export const STATS: Stat[] = [
  { id: "1", label: "Projetos entregues", label_en: "Projects delivered", value: 3500, suffix: "+" },
  { id: "2", label: "Marcas atendidas", label_en: "Brands served", value: 1100, suffix: "+" },
  { id: "3", label: "Clientes satisfeitos", label_en: "Happy clients", value: 100, suffix: "%" },
];
