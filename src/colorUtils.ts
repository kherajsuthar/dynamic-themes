import type { PartialThemeTokens, ResolvedThemeMode } from "./types";

const HEX_REGEX = /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function normalizeHex(hex: string): string | null {
  const match = hex.trim().match(HEX_REGEX);
  if (!match) return null;
  const raw = match[1];
  const full =
    raw.length === 3
      ? raw
        .split("")
        .map((c) => c + c)
        .join("")
      : raw;
  return `#${full.toLowerCase()}`;
}

export function hexToRgb(
  hex: string
): { r: number; g: number; b: number } | null {
  const normalized = normalizeHex(hex);
  if (!normalized) return null;
  const num = parseInt(normalized.slice(1), 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((n) => n.toString(16).padStart(2, "0"))
      .join("")
  );
}

/** Mixes two hex colors. weight=0 returns hexA, weight=1 returns hexB. */
export function mixHex(hexA: string, hexB: string, weight: number): string {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  if (!a || !b) return hexA;
  const w = Math.max(0, Math.min(1, weight));
  return rgbToHex(
    a.r + (b.r - a.r) * w,
    a.g + (b.g - a.g) * w,
    a.b + (b.b - a.b) * w
  );
}

/** WCAG relative luminance (0..1) */
export function getLuminance(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const [r, g, b] = [rgb.r, rgb.g, rgb.b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastForeground(hex: string): string {
  return getLuminance(hex) > 0.42 ? "#0f172a" : "#ffffff";
}

/**
 * Generates a full 50..950 shade scale plus tinted surfaces, menus,
 * borders, and scrollbar tokens from any arbitrary primary hex color.
 */
export function generateThemeFromPrimary(
  primaryHex: string,
  mode: ResolvedThemeMode
): PartialThemeTokens {
  const base = normalizeHex(primaryHex) ?? "#4f46e5";

  const primary50 = mixHex("#ffffff", base, 0.06);
  const primary100 = mixHex("#ffffff", base, 0.14);
  const primary200 = mixHex("#ffffff", base, 0.26);
  const primary300 = mixHex("#ffffff", base, 0.44);
  const primary400 = mixHex("#ffffff", base, 0.7);
  const primary500 = mixHex(base, "#ffffff", 0.12);
  const primary600 = base;
  const primary700 = mixHex(base, "#000000", 0.18);
  const primary800 = mixHex(base, "#000000", 0.36);
  const primary900 = mixHex(base, "#000000", 0.56);
  const primary950 = mixHex(base, "#000000", 0.74);

  if (mode === "dark") {
    // Constant calm dark page background; cards slightly dimmer; header/sidebar match card surface
    const bg = "#12141a";
    const bg2 = "#12141a";
    const surface = "#0d0f14";
    const surfaceMuted = "#1a1d26";
    const shell = surface;
    const border = mixHex("#232734", primary800, 0.28);
    const borderSubtle = mixHex("#1b1f2a", primary900, 0.22);

    return {
      primary50,
      primary100,
      primary200,
      primary300,
      primary400,
      primary500,
      primary600,
      primary700,
      primary800,
      primary900,
      primary950,

      bg,
      bg2,
      shell,
      surface,
      surfaceMuted,
      backdrop: "rgba(2, 6, 23, 0.65)",

      fg: "#f4f4f6",
      fgMuted: "#9ca3b4",
      fgSubtle: "#6b7280",
      border,
      borderSubtle,

      primary: primary500,
      primaryHover: primary400,
      primaryFg: getContrastForeground(primary500),
      primarySoft: mixHex(surface, primary600, 0.22),
      primarySoftFg: primary200,
      primaryRing: primary700,

      menuBg: shell,
      menuItemHoverBg: mixHex(shell, primary600, 0.16),
      menuItemHoverFg: primary100,
      menuItemActiveBg: mixHex(shell, primary600, 0.26),
      menuItemActiveFg: primary200,
      menuSectionFg: "#71798a",

      scrollbarTrack: shell,
      scrollbarThumb: mixHex(shell, primary600, 0.42),
      scrollbarThumbHover: primary500,
    };
  }

  // Light mode: dimmer warm page bg (#f3f1eb), brighter warm cards/header/sidebar (#fbfaf7),
  // plus crisp secondary bg2 (#ffffff) for public/web pages.
  const bg = "#f3f1eb";
  const bg2 = "#ffffff";
  const surface = "#fbfaf7";
  const surfaceMuted = "#ebe8e0";
  const shell = surface;
  const border = mixHex("#e5e2d9", base, 0.16);
  const borderSubtle = mixHex("#ece9e1", base, 0.1);

  return {
    primary50,
    primary100,
    primary200,
    primary300,
    primary400,
    primary500,
    primary600,
    primary700,
    primary800,
    primary900,
    primary950,

    bg,
    bg2,
    shell,
    surface,
    surfaceMuted,
    backdrop: "rgba(15, 23, 42, 0.45)",

    fg: "#18181b",
    fgMuted: "#52525b",
    fgSubtle: "#71717a",
    border,
    borderSubtle,

    primary: primary600,
    primaryHover: primary700,
    primaryFg: getContrastForeground(primary600),
    primarySoft: primary100,
    primarySoftFg: primary800,
    primaryRing: primary300,

    menuBg: shell,
    menuItemHoverBg: primary50,
    menuItemHoverFg: primary800,
    menuItemActiveBg: primary100,
    menuItemActiveFg: primary800,
    menuSectionFg: mixHex("#71717a", primary700, 0.2),

    scrollbarTrack: bg,
    scrollbarThumb: primary300,
    scrollbarThumbHover: primary500,
  };
}
