"use client";

import { useSyncExternalStore } from "react";
import { getTheme, setTheme, subscribeTheme } from "@/lib/theme";

const isDarkOnClient = () => getTheme() === "dark";
const isDarkOnServer = () => false;

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="theme-switch-icon theme-switch-sun" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="theme-switch-icon theme-switch-moon" aria-hidden="true">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
    </svg>
  );
}

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const isDark = useSyncExternalStore(subscribeTheme, isDarkOnClient, isDarkOnServer);

  return (
    <button
      type="button"
      aria-label="Dark mode"
      aria-pressed={isDark}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`theme-switch-button flex items-center min-h-[44px] min-w-[68px] ${className}`}
    >
      <span className="theme-switch">
        <span className="theme-switch-knob" />
        <SunIcon />
        <MoonIcon />
      </span>
    </button>
  );
}
