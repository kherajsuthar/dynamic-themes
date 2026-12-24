export { ThemeProvider, useTheme } from "./ThemeProvider";
export type { ThemeProviderProps } from "./ThemeProvider";

export { ThemeScript } from "./ThemeScript";
export type { ThemeScriptProps } from "./ThemeScript";

export {
  BASE_DARK_TOKENS,
  BASE_LIGHT_TOKENS,
  DEFAULT_PRESETS,
  defineTheme,
} from "./presets";

export {
  TOKEN_TO_CSS_VAR,
  applyTokensToElement,
  resolveThemeTokens,
  themeColors,
} from "./tokens";

export {
  generateThemeFromPrimary,
  getContrastForeground,
  getLuminance,
  hexToRgb,
  mixHex,
  normalizeHex,
  rgbToHex,
} from "./colorUtils";

export type {
  PartialThemeTokens,
  ResolvedThemeMode,
  ThemeConfigInput,
  ThemeContextValue,
  ThemeMode,
  ThemePreset,
  ThemeTokens,
} from "./types";
