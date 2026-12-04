"use client";

import { useEffect } from "react";

export function ScrollStart() {
  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const resetScroll = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      const isSectionLink = hash && hash !== "top" && document.getElementById(hash);

      if (isSectionLink && navigation?.type !== "reload") return;

      window.scrollTo(0, 0);
      window.requestAnimationFrame(() => window.scrollTo(0, 0));
    };

    resetScroll();
    window.addEventListener("pageshow", resetScroll);

    return () => {
      window.removeEventListener("pageshow", resetScroll);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  return null;
}
