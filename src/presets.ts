import { generateThemeFromPrimary } from "./colorUtils";
import type {
  ThemePreset,
  ThemeSurfaceStyleDefinition,
  ThemeTokens,
} from "./types";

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
    id: "zobclinic",
    name: "ZobClinic Blue & Red",
    primary: "#1e70f4",
    light: {
      danger: "#e50011",
      dangerSoft: "#fef2f2",
    },
    dark: {
      danger: "#f02830",
      dangerSoft: "#450a0a",
    },
  },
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

export const SURFACE_STYLES: ThemeSurfaceStyleDefinition[] = [
  {
    id: "default",
    name: "Default",
    description: "Clean flat surfaces",
  },
  {
    id: "warm",
    name: "Warm",
    description: "Warm cream paper surfaces",
    light: {
      bg: "#f3f1eb",
      shell: "#fbfaf7",
      surface: "#fbfaf7",
      surfaceMuted: "#ebe8e0",
      border: "#e5e2d9",
      borderSubtle: "#ece9e1",
    },
  },
  {
    id: "glassmorphism",
    name: "Glassmorphism",
    description: "Frosted translucent glass surfaces",
    light: {
      bg: "#f4f6f9",
      shell: "rgba(255, 255, 255, 0.56)",
      surface: "rgba(255, 255, 255, 0.62)",
      surfaceMuted: "rgba(255, 255, 255, 0.42)",
      backdrop: "rgba(9, 9, 11, 0.30)",
      fg: "#18181b",
      fgMuted: "#52525b",
      fgSubtle: "#71717a",
      border: "rgba(255, 255, 255, 0.78)",
      borderSubtle: "rgba(255, 255, 255, 0.45)",
      menuBg: "rgba(255, 255, 255, 0.58)",
    },
    dark: {
      bg: "#12141a",
      shell: "rgba(24, 24, 27, 0.62)",
      surface: "rgba(24, 24, 27, 0.66)",
      surfaceMuted: "rgba(39, 39, 42, 0.52)",
      backdrop: "rgba(0, 0, 0, 0.64)",
      fg: "#f4f4f5",
      fgMuted: "#a1a1aa",
      fgSubtle: "#71717a",
      border: "rgba(255, 255, 255, 0.14)",
      borderSubtle: "rgba(255, 255, 255, 0.08)",
      menuBg: "rgba(24, 24, 27, 0.64)",
    },
  },
  {
    id: "liquid-glass",
    name: "Liquid Glass",
    description: "iOS-style refractive liquid crystal glass",
    light: {
      bg: "#f4f6f9",
      shell: "rgba(255, 255, 255, 0.44)",
      surface: "rgba(255, 255, 255, 0.48)",
      surfaceMuted: "rgba(255, 255, 255, 0.32)",
      backdrop: "rgba(9, 9, 11, 0.24)",
      fg: "#111113",
      fgMuted: "#52525b",
      fgSubtle: "#71717a",
      border: "rgba(255, 255, 255, 0.86)",
      borderSubtle: "rgba(255, 255, 255, 0.52)",
      menuBg: "rgba(255, 255, 255, 0.46)",
    },
    dark: {
      bg: "#12141a",
      shell: "rgba(22, 22, 26, 0.52)",
      surface: "rgba(26, 26, 30, 0.56)",
      surfaceMuted: "rgba(39, 39, 44, 0.44)",
      backdrop: "rgba(0, 0, 0, 0.60)",
      fg: "#fafafa",
      fgMuted: "#a1a1aa",
      fgSubtle: "#71717a",
      border: "rgba(255, 255, 255, 0.20)",
      borderSubtle: "rgba(255, 255, 255, 0.10)",
      menuBg: "rgba(22, 22, 26, 0.54)",
    },
  },
  {
    id: "neumorphism",
    name: "Neumorphism",
    description: "Soft extruded tactile surfaces",
    light: {
      bg: "#e4e9f2",
      shell: "#e4e9f2",
      surface: "#e4e9f2",
      surfaceMuted: "#dce2ed",
      fg: "#1e293b",
      fgMuted: "#475569",
      fgSubtle: "#64748b",
      border: "#cdd5e3",
      borderSubtle: "#d6deeb",
      menuBg: "#e4e9f2",
      menuItemHoverBg: "#dbe2ee",
      menuItemActiveBg: "#d3dceb",
    },
    dark: {
      bg: "#1e222b",
      shell: "#1e222b",
      surface: "#1e222b",
      surfaceMuted: "#191c24",
      fg: "#e2e8f0",
      fgMuted: "#94a3b8",
      fgSubtle: "#64748b",
      border: "#2d3342",
      borderSubtle: "#252a36",
      menuBg: "#1e222b",
      menuItemHoverBg: "#252a35",
      menuItemActiveBg: "#2c3240",
    },
  },
];
