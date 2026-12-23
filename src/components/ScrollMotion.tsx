"use client";

import { useEffect } from "react";

/** Menandai [data-reveal] saat masuk layar; animasinya ada di globals.css. */
export function ScrollMotion() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-visible", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((element) => observer.observe(element));
    // Konten baru disembunyikan setelah observer siap, jadi tetap terbaca jika JS gagal.
    document.documentElement.setAttribute("data-motion", "");
    return () => {
      observer.disconnect();
      document.documentElement.removeAttribute("data-motion");
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}
