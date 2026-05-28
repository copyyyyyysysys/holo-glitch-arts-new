import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useActiveSection } from "@/hooks/useActiveSection";
import { WHATSAPP_URL } from "@/lib/whatsapp";
import Button8bit from "@/components/ui/button-8bit";
import logoNavbar from "@/assets/logo-navbar-mendes.png";

const sections = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "work", href: "#work" },
  { key: "community", href: "#community" },
  { key: "contact", href: "#contact" },
] as const;

export const Navbar = () => {
  const { t, i18n } = useTranslation();
  
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sections.map((s) => s.key));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const setLang = (lng: "br" | "en") => {
    i18n.changeLanguage(lng);
    localStorage.setItem("lang", lng);
  };

  const lang = i18n.language?.startsWith("en") ? "en" : "br";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "py-3 backdrop-blur-xl bg-background/70 border-b border-border/60" : "py-5 bg-transparent"
      )}
    >
      <nav className="container flex items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-2.5 group" data-cursor="link">
          <span className="relative inline-block w-9 h-9 overflow-hidden rounded-full ring-1 ring-primary/40 shadow-[0_0_18px_hsl(var(--primary)/0.45)] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_28px_hsl(var(--primary)/0.7)]">
            <img src={logoNavbar} alt="MENDES MOTION" className="w-full h-full object-cover" />
          </span>
          <span className="hidden sm:inline font-pixel text-xs text-foreground tracking-wider">
            MENDES<span className="text-primary">/</span>MOTION
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {sections.map((s) => {
            const isActive = active === s.key;
            return (
              <li key={s.key}>
                <a
                  href={s.href}
                  className={cn(
                    "relative font-display text-xs uppercase tracking-[0.2em] transition-colors duration-300",
                    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {t(`nav.${s.key}`)}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -bottom-2 left-0 h-px bg-primary transition-all duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]",
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-1 font-display text-xs uppercase tracking-widest">
            <button onClick={() => setLang("br")}
              className={cn("px-1.5 py-0.5 transition-colors", lang === "br" ? "text-primary" : "text-muted-foreground hover:text-foreground")}>BR</button>
            <span className="text-muted-foreground">/</span>
            <button onClick={() => setLang("en")}
              className={cn("px-1.5 py-0.5 transition-colors", lang === "en" ? "text-primary" : "text-muted-foreground hover:text-foreground")}>EN</button>
          </div>

          <Button8bit
            as="a"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="sm"
            className="hidden sm:inline-flex"
            data-cursor="link"
          >
            {t("nav.cta")}
          </Button8bit>

          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border animate-fade-in">
          <ul className="container py-6 flex flex-col gap-4">
            {sections.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "font-display text-sm uppercase tracking-[0.2em]",
                    active === s.key ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {t(`nav.${s.key}`)}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-2 pt-2">
              <button onClick={() => setLang("br")} className={cn("text-xs uppercase tracking-widest", lang === "br" ? "text-primary" : "text-muted-foreground")}>BR</button>
              <span className="text-muted-foreground">/</span>
              <button onClick={() => setLang("en")} className={cn("text-xs uppercase tracking-widest", lang === "en" ? "text-primary" : "text-muted-foreground")}>EN</button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
