export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "pl-theme";

const DARK_QUERY = "(prefers-color-scheme: dark)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const THEME_CHANGE_CLASS = "theme-changing";
const THEME_CHANGE_MS = 250;

let chosenThisPage: Theme | null = null;

export const THEME_INIT_SCRIPT = `(function(){var s=null;try{s=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}var d=s==="dark"||s==="light"?s==="dark":window.matchMedia("${DARK_QUERY}").matches;document.documentElement.setAttribute("data-theme",d?"dark":"light")})()`;

function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

function readSavedTheme(): Theme | null {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(saved) ? saved : null;
  } catch {
    return null;
  }
}

function saveTheme(theme: Theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked (private mode); the choice then lasts for this page only.
  }
}

function systemTheme(): Theme {
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

export function getTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

function fadeThemeChange() {
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
  const root = document.documentElement;
  root.classList.add(THEME_CHANGE_CLASS);
  window.setTimeout(() => root.classList.remove(THEME_CHANGE_CLASS), THEME_CHANGE_MS);
}

function preferredTheme(): Theme {
  return readSavedTheme() ?? chosenThisPage ?? systemTheme();
}

export function setTheme(theme: Theme) {
  chosenThisPage = theme;
  fadeThemeChange();
  applyTheme(theme);
  saveTheme(theme);
}

export function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  const onStorage = (event: StorageEvent) => {
    if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
    if (isTheme(event.newValue)) {
      chosenThisPage = event.newValue;
      applyTheme(event.newValue);
    } else {
      chosenThisPage = null;
      applyTheme(systemTheme());
    }
  };
  const media = window.matchMedia(DARK_QUERY);
  const onSystemChange = () => applyTheme(preferredTheme());

  window.addEventListener("storage", onStorage);
  media.addEventListener("change", onSystemChange);

  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", onSystemChange);
  };
}
