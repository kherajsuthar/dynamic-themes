export type ThemeMode = "light" | "dark" | "system";
export type ResolvedThemeMode = "light" | "dark";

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

export interface ThemePreset {
  id: string;
  name: string;
  primary: string;
  light?: PartialThemeTokens;
  dark?: PartialThemeTokens;
}

export interface ThemeConfigInput {
  mode?: ThemeMode;
  preset?: string;
  primaryColor?: string | null;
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
  primaryColor: string;
  isCustomPrimary: boolean;
  tokens: ThemeTokens;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  setPreset: (presetId: string) => void;
  setPrimaryColor: (hex: string) => void;
  setCustomTokens: (tokens: {
    light?: PartialThemeTokens;
    dark?: PartialThemeTokens;
  }) => void;
  registerPreset: (preset: ThemePreset, activate?: boolean) => void;
  applyTheme: (config: ThemeConfigInput) => void;
  resetTheme: () => void;
}
