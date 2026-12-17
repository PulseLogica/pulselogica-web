"use client";

import { useEffect, useRef, useState } from "react";
import { BOOK_STRATEGY_SESSION_URL } from "@/lib/constants";

// Trims the sticky header off the top, and stretches the bottom so that a hero
// button still below the fold does not count as scrolled away.
const HERO_CTA_MARGIN = "-69px 0px 100000px 0px";

/** Phone-only bar, shown once the hero button has scrolled out of view. */
export default function MobileStickyCta() {
  const bar = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById("hero-cta");
    if (!heroCta) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
      rootMargin: HERO_CTA_MARGIN,
    });
    observer.observe(heroCta);
    return () => observer.disconnect();
  }, []);

  // Reserve room for the bar so it never covers the footer or the back-to-top button.
  useEffect(() => {
    const element = bar.current;
    if (!element) return;
    const root = document.documentElement;
    const reserve = () => {
      root.style.setProperty("--sticky-cta-h", `${element.offsetHeight}px`);
      document.body.style.paddingBottom = `${element.offsetHeight}px`;
    };
    const observer = new ResizeObserver(reserve);
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--sticky-cta-h");
      document.body.style.paddingBottom = "";
    };
  }, []);

  return (
    <div
      ref={bar}
      className={`md:hidden fixed bottom-0 left-0 right-0 z-40 p-3 bg-navbg border-t border-line ${
        visible ? "" : "hidden"
      }`}
    >
      <a href={BOOK_STRATEGY_SESSION_URL} className="btn-primary block text-center font-semibold text-sm py-3.5 rounded-lg">
        Take the Pulse Check
      </a>
    </div>
  );
}
