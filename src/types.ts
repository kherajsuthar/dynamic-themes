export type ThemeMode = "light" | "dark" | "system";
export type ResolvedThemeMode = "light" | "dark";
export type SidebarColorMode = "auto" | "dark" | "light" | "custom";

export interface ThemeTokens {
  /** Full primary color scale (50 = ultra light, 950 = ultra dark) */
  primary50: string;
  primary100: string;
  primary200: string;
  primary300: string;
  primary400: string;
  primary500: string;
  primary600: string;
  primary700: string;
  primary800: string;
  primary900: string;
  primary950: string;

  /** Main page background (lighter than shell in both modes) */
  bg: string;
  /** Secondary crisp page background (e.g. pure white in light mode) */
  bg2: string;
  /** Header & Sidebar shell background */
  shell: string;
  /** Card / elevated panel background */
  surface: string;
  /** Subtle nested surface (inputs, badges, nested cards) */
  surfaceMuted: string;
  /** Backdrop overlay color */
  backdrop: string;

  /** Primary foreground text */
  fg: string;
  /** Secondary / muted text */
  fgMuted: string;
  /** Subtle text / labels */
  fgSubtle: string;
  /** Default border color */
  border: string;
  /** Subtle divider border */
  borderSubtle: string;

  /** Primary brand tokens */
  primary: string;
  primaryHover: string;
  primaryFg: string;
  primarySoft: string;
  primarySoftFg: string;
  primaryRing: string;

  /** Sidebar & Navigation menu tokens */
  menuBg: string;
  menuItemHoverBg: string;
  menuItemHoverFg: string;
  menuItemActiveBg: string;
  menuItemActiveFg: string;
  menuSectionFg: string;

  /** Scrollbar tokens */
  scrollbarTrack: string;
  scrollbarThumb: string;
  scrollbarThumbHover: string;

  /** Semantic status colors */
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
  info: string;
  infoSoft: string;
}

export type PartialThemeTokens = Partial<ThemeTokens>;

export type ThemePresetVariant = "color" | "glassmorphism" | "liquid-glass" | "neumorphism";
export type ThemeSurfaceStyle = "default" | "warm" | "glassmorphism" | "liquid-glass" | "neumorphism";
export type ThemeRadiusScale = "min" | "medium" | "large";

export interface ThemeSurfaceStyleDefinition {
  id: ThemeSurfaceStyle;
  name: string;
  description: string;
  light?: PartialThemeTokens;
  dark?: PartialThemeTokens;
}

export interface ThemePreset {
  id: string;
  name: string;
  primary: string;
  description?: string;
  variant?: ThemePresetVariant;
  light?: PartialThemeTokens;
  dark?: PartialThemeTokens;
}

export interface ThemeWallpaper {
  id: string;
  name: string;
  url: string;
  darkUrl?: string;
  preview: string;
  darkPreview?: string;
}

export interface ThemeConfigInput {
  mode?: ThemeMode;
  preset?: string;
  surfaceStyle?: ThemeSurfaceStyle;
  radiusScale?: ThemeRadiusScale;
  primaryColor?: string | null;
  sidebarMode?: SidebarColorMode;
  sidebarColor?: string;
  showBorders?: boolean;
  wallpaper?: string;
  customWallpaper?: string | null;
  customTokens?: {
    light?: PartialThemeTokens;
    dark?: PartialThemeTokens;
  };
}

export interface ThemeContextValue {
  mode: ThemeMode;
  resolvedMode: ResolvedThemeMode;
  preset: string;
  presets: ThemePreset[];
  surfaceStyle: ThemeSurfaceStyle;
  radiusScale: ThemeRadiusScale;
  primaryColor: string;
  isCustomPrimary: boolean;
  sidebarMode: SidebarColorMode;
  sidebarColor: string;
  showBorders: boolean;
  wallpaper: string;
  wallpapers: ThemeWallpaper[];
  customWallpaper: string | null;
  activeWallpaperUrl: string | null;
  tokens: ThemeTokens;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  setPreset: (presetId: string) => void;
  setSurfaceStyle: (style: ThemeSurfaceStyle) => void;
  setRadiusScale: (scale: ThemeRadiusScale) => void;
  setPrimaryColor: (hex: string) => void;
  setSidebarMode: (mode: SidebarColorMode) => void;
  setSidebarColor: (hex: string) => void;
  setShowBorders: (show: boolean) => void;
  toggleBorders: () => void;
  setWallpaper: (wallpaperId: string) => void;
  setCustomWallpaper: (dataUrlOrUrl: string | null) => void;
  setCustomTokens: (tokens: {
    light?: PartialThemeTokens;
    dark?: PartialThemeTokens;
  }) => void;
  registerPreset: (preset: ThemePreset, activate?: boolean) => void;
  applyTheme: (config: ThemeConfigInput) => void;
  resetTheme: () => void;
}
