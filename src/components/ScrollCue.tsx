"use client";

import { useEffect, useState } from "react";

const HIDE_AFTER_PX = 40;

/** Bouncing arrow shown only while the visitor is still on the first screen. */
export default function ScrollCue() {
  const [atTop, setAtTop] = useState(false);

  useEffect(() => {
    const update = () => setAtTop(window.scrollY < HIDE_AFTER_PX);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a
      href="#backs"
      aria-label="See what is below"
      className={`scroll-cue fixed bottom-20 md:bottom-4 left-1/2 -ml-[22px] z-30 hidden md:flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg text-ink ${
        atTop ? "" : "invisible"
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 5v14M6 13l6 6 6-6" />
      </svg>
    </a>
  );
}
