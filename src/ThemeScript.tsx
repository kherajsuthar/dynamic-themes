import React from "react";
import type { ThemeMode } from "./types";

export interface ThemeScriptProps {
  storageKey?: string;
  defaultMode?: ThemeMode;
}

/**
 * Prevents flash of wrong light/dark mode on initial Next.js SSR load.
 * Place inside <head> in your root layout.
 */
export function ThemeScript({
  storageKey = "zobclinic-theme",
  defaultMode = "system",
}: ThemeScriptProps) {
  const script = `
(function() {
  try {
    var raw = localStorage.getItem(${JSON.stringify(storageKey)});
    var parsed = raw ? JSON.parse(raw) : null;
    var mode = (parsed && parsed.mode) || ${JSON.stringify(defaultMode)};
    var isDark = mode === 'dark' || (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';
    if (parsed && parsed.preset) {
      root.dataset.themePreset = parsed.preset;
    }
    if (parsed && parsed.surfaceStyle) {
      root.dataset.themeStyle = parsed.surfaceStyle;
    }
    if (parsed && typeof parsed.showBorders === 'boolean') {
      root.dataset.zcBorders = parsed.showBorders ? 'true' : 'false';
      root.classList.toggle('zc-borders', parsed.showBorders);
    }
    if (parsed && parsed.radiusScale) {
      root.dataset.zcRadius = parsed.radiusScale;
    }
  } catch (e) {}
})();
`.trim();

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
