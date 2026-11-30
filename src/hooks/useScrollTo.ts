import { useCallback } from "react";
import { useLenis } from "lenis/react";

/** Espace entre le bas du header fixe et le haut de la section visée. */
const HEADER_GAP = 24;

/**
 * Cible le titre de section plutôt que la section : celle-ci a un grand padding haut,
 * qui ferait atterrir le titre bien trop bas. On inclut le bloc titre (label + h2).
 */
function resolveTarget(el: HTMLElement) {
  const labelledBy = el.getAttribute("aria-labelledby");
  const heading = labelledBy ? document.getElementById(labelledBy) : null;
  return heading?.closest("header") ?? heading ?? el;
}

/** Défilement fluide vers une section (Lenis si actif, sinon natif). */
export function useScrollTo() {
  const lenis = useLenis();

  return useCallback(
    (target: string | number, options: { immediate?: boolean } = {}) => {
      if (typeof target === "number") {
        if (lenis) lenis.scrollTo(target, { immediate: options.immediate, force: true });
        else window.scrollTo({ top: target, behavior: options.immediate ? "auto" : "smooth" });
        return true;
      }
      const el = document.getElementById(target.replace(/^#/, ""));
      if (!el) return false;
      const anchor = resolveTarget(el);
      if (lenis) {
        // Après un changement de page, Lenis connaît encore la hauteur de l'ancienne : on la recalcule.
        lenis.resize();
        // Lenis retire déjà `scroll-padding-top` (= hauteur du header) : un petit offset
        // négatif ajoute seulement l'espace visuel voulu sous le header.
        lenis.scrollTo(anchor, { offset: -HEADER_GAP, immediate: options.immediate, force: true });
      } else {
        const headerH = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const top = anchor.getBoundingClientRect().top + window.scrollY - headerH - HEADER_GAP;
        window.scrollTo({ top, behavior: options.immediate ? "auto" : "smooth" });
      }
      return true;
    },
    [lenis],
  );
}
