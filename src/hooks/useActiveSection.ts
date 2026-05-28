import { useEffect, useState } from "react";

/**
 * Robust scroll-spy: tracks the section currently under the top viewport band.
 * Uses scroll position (works reliably with Lenis smooth scroll and tall sections).
 */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] || "");

  useEffect(() => {
    const compute = () => {
      const offset = window.innerHeight * 0.35; // top band
      const y = window.scrollY + offset;

      let current = ids[0] || "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (y >= top && y < bottom) {
          current = id;
          break;
        }
        if (y >= top) current = id; // fallback for last passed
      }

      // Edge: if at very bottom of page, force last id
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
        current = ids[ids.length - 1] || current;
      }

      setActive((prev) => (prev === current ? prev : current));
    };

    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
    };
  }, [ids.join(",")]);

  return active;
}
