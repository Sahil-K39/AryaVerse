"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollRevealManager() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-in");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -10% 0px",
      },
    );

    const trackedPanels = new WeakSet<HTMLElement>();
    let revealIndex = 0;

    const revealNow = (panel: HTMLElement) => {
      panel.classList.add("reveal-in");
      observer.unobserve(panel);
    };

    const preparePanel = (panel: HTMLElement) => {
      if (trackedPanels.has(panel)) {
        return;
      }

      trackedPanels.add(panel);
      panel.style.setProperty("--reveal-order", String(revealIndex % 6));
      revealIndex += 1;

      if (prefersReducedMotion) {
        revealNow(panel);
        return;
      }

      panel.classList.remove("reveal-in");
      observer.observe(panel);

      const rect = panel.getBoundingClientRect();
      const alreadyVisible = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;

      if (alreadyVisible) {
        window.requestAnimationFrame(() => {
          revealNow(panel);
        });
      }
    };

    const scanPanels = (root: ParentNode = document) => {
      const panels = Array.from(root.querySelectorAll<HTMLElement>(".reveal-panel"));
      panels.forEach(preparePanel);
    };

    scanPanels();

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) {
            return;
          }

          if (node.matches(".reveal-panel")) {
            preparePanel(node);
          }

          scanPanels(node);
        });
      });
    });

    if (document.body) {
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }

    const safetyTimeout = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>(".reveal-panel").forEach((panel) => {
        panel.classList.add("reveal-in");
      });
    }, 1800);

    return () => {
      window.clearTimeout(safetyTimeout);
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
