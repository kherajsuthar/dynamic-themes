import { generateThemeFromPrimary } from "./colorUtils";
import type { ThemePreset, ThemeTokens } from "./types";

const DEFAULT_STATUS_LIGHT = {
  success: "#10b981",
  successSoft: "#ecfdf5",
  warning: "#f59e0b",
  warningSoft: "#fffbeb",
  danger: "#ef4444",
  dangerSoft: "#fef2f2",
  info: "#0ea5e9",
  infoSoft: "#f0f9ff",
};

const DEFAULT_STATUS_DARK = {
  success: "#34d399",
  successSoft: "#064e3b",
  warning: "#fbbf24",
  warningSoft: "#451a03",
  danger: "#f87171",
  dangerSoft: "#450a0a",
  info: "#38bdf8",
  infoSoft: "#082f49",
};

export const BASE_LIGHT_TOKENS: ThemeTokens = {
  ...(generateThemeFromPrimary("#4f46e5", "light") as ThemeTokens),
  ...DEFAULT_STATUS_LIGHT,
};

export const BASE_DARK_TOKENS: ThemeTokens = {
  ...(generateThemeFromPrimary("#4f46e5", "dark") as ThemeTokens),
  ...DEFAULT_STATUS_DARK,
};

/**
 * Helper to define a new theme preset with full type safety.
 * Example: defineTheme({ id: "ocean", name: "Ocean", primary: "#0284c7" })
 */
export function defineTheme(preset: ThemePreset): ThemePreset {
  return preset;
}

export const DEFAULT_PRESETS: ThemePreset[] = [
  {
    id: "indigo",
    name: "Indigo",
    primary: "#4f46e5",
  },
  {
    id: "red",
    name: "Crimson Red",
    primary: "#dc2626",
  },
  {
    id: "blue",
    name: "Ocean Blue",
    primary: "#2563eb",
  },
  {
    id: "emerald",
    name: "Emerald",
    primary: "#059669",
  },
  {
    id: "teal",
    name: "Clinical Teal",
    primary: "#0d9488",
  },
  {
    id: "violet",
    name: "Royal Violet",
    primary: "#7c3aed",
  },
  {
    id: "rose",
    name: "Rose",
    primary: "#e11d48",
  },
  {
    id: "amber",
    name: "Amber",
    primary: "#d97706",
  },
];
