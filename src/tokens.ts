import { generateThemeFromPrimary, normalizeHex } from "./colorUtils";
import {
  BASE_DARK_TOKENS,
  BASE_LIGHT_TOKENS,
  DEFAULT_PRESETS,
  SURFACE_STYLES,
} from "./presets";
import type {
  PartialThemeTokens,
  ResolvedThemeMode,
  ThemePreset,
  ThemeSurfaceStyle,
  ThemeTokens,
} from "./types";

export const TOKEN_TO_CSS_VAR: Record<keyof ThemeTokens, string> = {
  primary50: "--zc-primary-50",
  primary100: "--zc-primary-100",
  primary200: "--zc-primary-200",
  primary300: "--zc-primary-300",
  primary400: "--zc-primary-400",
  primary500: "--zc-primary-500",
  primary600: "--zc-primary-600",
  primary700: "--zc-primary-700",
  primary800: "--zc-primary-800",
  primary900: "--zc-primary-900",
  primary950: "--zc-primary-950",

  bg: "--zc-bg",
  bg2: "--zc-bg-2",
  shell: "--zc-shell",
  surface: "--zc-surface",
  surfaceMuted: "--zc-surface-muted",
  backdrop: "--zc-backdrop",

  fg: "--zc-fg",
  fgMuted: "--zc-fg-muted",
  fgSubtle: "--zc-fg-subtle",
  border: "--zc-border",
  borderSubtle: "--zc-border-subtle",

  primary: "--zc-primary",
  primaryHover: "--zc-primary-hover",
  primaryFg: "--zc-primary-fg",
  primarySoft: "--zc-primary-soft",
  primarySoftFg: "--zc-primary-soft-fg",
  primaryRing: "--zc-primary-ring",

  menuBg: "--zc-menu-bg",
  menuItemHoverBg: "--zc-menu-hover-bg",
  menuItemHoverFg: "--zc-menu-hover-fg",
  menuItemActiveBg: "--zc-menu-active-bg",
  menuItemActiveFg: "--zc-menu-active-fg",
  menuSectionFg: "--zc-menu-section-fg",

  scrollbarTrack: "--zc-scrollbar-track",
  scrollbarThumb: "--zc-scrollbar-thumb",
  scrollbarThumbHover: "--zc-scrollbar-thumb-hover",

  success: "--zc-success",
  successSoft: "--zc-success-soft",
  warning: "--zc-warning",
  warningSoft: "--zc-warning-soft",
  danger: "--zc-danger",
  dangerSoft: "--zc-danger-soft",
  info: "--zc-info",
  infoSoft: "--zc-info-soft",
};

/**
 * Importable semantic color references backed by CSS variables.
 * Use directly in inline styles, SVG props, or charts without hardcoding hex values.
 */
export const themeColors: Record<keyof ThemeTokens, string> = {
  primary50: "var(--zc-primary-50)",
  primary100: "var(--zc-primary-100)",
  primary200: "var(--zc-primary-200)",
  primary300: "var(--zc-primary-300)",
  primary400: "var(--zc-primary-400)",
  primary500: "var(--zc-primary-500)",
  primary600: "var(--zc-primary-600)",
  primary700: "var(--zc-primary-700)",
  primary800: "var(--zc-primary-800)",
  primary900: "var(--zc-primary-900)",
  primary950: "var(--zc-primary-950)",

  bg: "var(--zc-bg)",
  bg2: "var(--zc-bg-2)",
  shell: "var(--zc-shell)",
  surface: "var(--zc-surface)",
  surfaceMuted: "var(--zc-surface-muted)",
  backdrop: "var(--zc-backdrop)",

  fg: "var(--zc-fg)",
  fgMuted: "var(--zc-fg-muted)",
  fgSubtle: "var(--zc-fg-subtle)",
  border: "var(--zc-border)",
  borderSubtle: "var(--zc-border-subtle)",

  primary: "var(--zc-primary)",
  primaryHover: "var(--zc-primary-hover)",
  primaryFg: "var(--zc-primary-fg)",
  primarySoft: "var(--zc-primary-soft)",
  primarySoftFg: "var(--zc-primary-soft-fg)",
  primaryRing: "var(--zc-primary-ring)",

  menuBg: "var(--zc-menu-bg)",
  menuItemHoverBg: "var(--zc-menu-hover-bg)",
  menuItemHoverFg: "var(--zc-menu-hover-fg)",
  menuItemActiveBg: "var(--zc-menu-active-bg)",
  menuItemActiveFg: "var(--zc-menu-active-fg)",
  menuSectionFg: "var(--zc-menu-section-fg)",

  scrollbarTrack: "var(--zc-scrollbar-track)",
  scrollbarThumb: "var(--zc-scrollbar-thumb)",
  scrollbarThumbHover: "var(--zc-scrollbar-thumb-hover)",

  success: "var(--zc-success)",
  successSoft: "var(--zc-success-soft)",
  warning: "var(--zc-warning)",
  warningSoft: "var(--zc-warning-soft)",
  danger: "var(--zc-danger)",
  dangerSoft: "var(--zc-danger-soft)",
  info: "var(--zc-info)",
  infoSoft: "var(--zc-info-soft)",
};

export function resolveThemeTokens(options: {
  mode: ResolvedThemeMode;
  presetId: string;
  surfaceStyle?: ThemeSurfaceStyle;
  presets?: ThemePreset[];
  customPrimaryColor?: string | null;
  customTokens?: {
    light?: PartialThemeTokens;
    dark?: PartialThemeTokens;
  };
}): ThemeTokens {
  const {
    mode,
    presetId,
    surfaceStyle = "default",
    presets = DEFAULT_PRESETS,
    customPrimaryColor,
    customTokens,
  } = options;

  const base = mode === "dark" ? BASE_DARK_TOKENS : BASE_LIGHT_TOKENS;
  const preset = presets.find((p) => p.id === presetId) ?? presets[0];

  const effectivePrimary =
    normalizeHex(customPrimaryColor ?? "") ??
    preset?.primary ??
    base.primary;

  const generatedPalette = generateThemeFromPrimary(effectivePrimary, mode);
  const presetOverrides = mode === "dark" ? preset?.dark : preset?.light;
  const styleDef = SURFACE_STYLES.find((s) => s.id === surfaceStyle);
  const styleOverrides = mode === "dark" ? styleDef?.dark : styleDef?.light;
  const userOverrides =
    mode === "dark" ? customTokens?.dark : customTokens?.light;

  return {
    ...base,
    ...generatedPalette,
    ...presetOverrides,
    ...styleOverrides,
    ...userOverrides,
  };
}

export function applyTokensToElement(
  element: HTMLElement,
  tokens: ThemeTokens,
  mode: ResolvedThemeMode,
  presetId: string,
  surfaceStyle: ThemeSurfaceStyle = "default"
): void {
  element.classList.toggle("dark", mode === "dark");
  element.dataset.themeMode = mode;
  element.dataset.themePreset = presetId;
  element.dataset.themeStyle = surfaceStyle;
  element.style.colorScheme = mode;

  (Object.keys(TOKEN_TO_CSS_VAR) as Array<keyof ThemeTokens>).forEach(
    (key) => {
      element.style.setProperty(TOKEN_TO_CSS_VAR[key], tokens[key]);
    }
  );
}
