export { ThemeProvider, useTheme } from "./ThemeProvider";
export type { ThemeProviderProps } from "./ThemeProvider";

export { ThemeScript } from "./ThemeScript";
export type { ThemeScriptProps } from "./ThemeScript";

export {
  BASE_DARK_TOKENS,
  BASE_LIGHT_TOKENS,
  DEFAULT_PRESETS,
  SURFACE_STYLES,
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

export {
  DEFAULT_GLASS_WALLPAPER_ID,
  WALLPAPERS,
  compressWallpaperFile,
  resolveWallpaperUrl,
} from "./wallpapers";

export type {
  PartialThemeTokens,
  ResolvedThemeMode,
  SidebarColorMode,
  ThemeConfigInput,
  ThemeContextValue,
  ThemeMode,
  ThemePreset,
  ThemePresetVariant,
  ThemeRadiusScale,
  ThemeSurfaceStyle,
  ThemeSurfaceStyleDefinition,
  ThemeTokens,
  ThemeWallpaper,
} from "./types";
