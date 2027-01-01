"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { getLuminance, normalizeHex } from "./colorUtils";
import { DEFAULT_PRESETS } from "./presets";
import { applyTokensToElement, resolveThemeTokens } from "./tokens";
import {
  DEFAULT_GLASS_WALLPAPER_ID,
  WALLPAPERS,
  resolveWallpaperUrl,
} from "./wallpapers";
import type {
  PartialThemeTokens,
  ResolvedThemeMode,
  SidebarColorMode,
  ThemeConfigInput,
  ThemeContextValue,
  ThemeMode,
  ThemePreset,
  ThemeRadiusScale,
  ThemeSurfaceStyle,
} from "./types";

const DEFAULT_STORAGE_KEY = "zobclinic-theme";

interface PersistedThemeState {
  mode: ThemeMode;
  preset: string;
  surfaceStyle?: ThemeSurfaceStyle;
  radiusScale?: ThemeRadiusScale;
  primaryColor: string | null;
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

const ThemeContext = createContext<ThemeContextValue | null>(null);

function subscribeSystemDark(callback: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getSystemDarkSnapshot(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getSystemDarkServerSnapshot(): boolean {
  return false;
}

function readStoredTheme(storageKey: string): PersistedThemeState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedThemeState;
  } catch {
    return null;
  }
}

function writeStoredTheme(storageKey: string, state: PersistedThemeState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

export interface ThemeProviderProps {
  children: React.ReactNode;
  defaultMode?: ThemeMode;
  defaultPreset?: string;
  defaultSurfaceStyle?: ThemeSurfaceStyle;
  defaultRadiusScale?: ThemeRadiusScale;
  defaultPrimaryColor?: string | null;
  defaultSidebarMode?: SidebarColorMode;
  defaultSidebarColor?: string;
  defaultShowBorders?: boolean;
  defaultWallpaper?: string;
  /** Override all built-in presets */
  presets?: ThemePreset[];
  /** Add extra custom themes alongside the built-in presets */
  extraPresets?: ThemePreset[];
  storageKey?: string;
}

export function ThemeProvider({
  children,
  defaultMode = "system",
  defaultPreset = "indigo",
  defaultSurfaceStyle = "default",
  defaultRadiusScale = "medium",
  defaultPrimaryColor = null,
  defaultSidebarMode = "auto",
  defaultSidebarColor = "#0945a6",
  defaultShowBorders = false,
  defaultWallpaper = "none",
  presets = DEFAULT_PRESETS,
  extraPresets = [],
  storageKey = DEFAULT_STORAGE_KEY,
}: ThemeProviderProps) {
  const systemDark = useSyncExternalStore(
    subscribeSystemDark,
    getSystemDarkSnapshot,
    getSystemDarkServerSnapshot
  );

  const [state, setState] = useState<PersistedThemeState>(() => {
    const stored = readStoredTheme(storageKey);
    if (stored) {
      return {
        mode: stored.mode ?? defaultMode,
        preset: stored.preset ?? defaultPreset,
        surfaceStyle: stored.surfaceStyle ?? defaultSurfaceStyle,
        radiusScale: stored.radiusScale ?? defaultRadiusScale,
        primaryColor: stored.primaryColor ?? defaultPrimaryColor,
        sidebarMode: stored.sidebarMode ?? defaultSidebarMode,
        sidebarColor: stored.sidebarColor ?? defaultSidebarColor,
        showBorders: stored.showBorders ?? defaultShowBorders,
        wallpaper: stored.wallpaper ?? defaultWallpaper,
        customWallpaper: stored.customWallpaper ?? null,
        customTokens: stored.customTokens,
      };
    }
    return {
      mode: defaultMode,
      preset: defaultPreset,
      surfaceStyle: defaultSurfaceStyle,
      radiusScale: defaultRadiusScale,
      primaryColor: defaultPrimaryColor,
      sidebarMode: defaultSidebarMode,
      sidebarColor: defaultSidebarColor,
      showBorders: defaultShowBorders,
      wallpaper:
        defaultSurfaceStyle === "glassmorphism" || defaultSurfaceStyle === "liquid-glass"
          ? DEFAULT_GLASS_WALLPAPER_ID
          : defaultWallpaper,
      customWallpaper: null,
    };
  });

  const [dynamicPresets, setDynamicPresets] = useState<ThemePreset[]>([]);

  const allPresets = useMemo(() => {
    const map = new Map<string, ThemePreset>();
    [...presets, ...extraPresets, ...dynamicPresets].forEach((p) => {
      map.set(p.id, p);
    });
    return Array.from(map.values());
  }, [presets, extraPresets, dynamicPresets]);

  const resolvedMode: ResolvedThemeMode = useMemo(() => {
    if (state.mode === "system") {
      return systemDark ? "dark" : "light";
    }
    return state.mode;
  }, [state.mode, systemDark]);

  const surfaceStyle: ThemeSurfaceStyle = state.surfaceStyle ?? "default";
  const radiusScale: ThemeRadiusScale = state.radiusScale ?? defaultRadiusScale;

  const tokens = useMemo(
    () =>
      resolveThemeTokens({
        mode: resolvedMode,
        presetId: state.preset,
        surfaceStyle,
        presets: allPresets,
        customPrimaryColor: state.primaryColor,
        customTokens: state.customTokens,
      }),
    [
      resolvedMode,
      state.preset,
      surfaceStyle,
      allPresets,
      state.primaryColor,
      state.customTokens,
    ]
  );

  const sidebarMode: SidebarColorMode = state.sidebarMode ?? defaultSidebarMode;
  const sidebarColor: string = state.sidebarColor ?? defaultSidebarColor;
  const showBorders = Boolean(state.showBorders);
  const wallpaper = state.wallpaper ?? "none";
  const customWallpaper = state.customWallpaper ?? null;
  const activeWallpaperUrl =
    surfaceStyle === "neumorphism"
      ? null
      : resolveWallpaperUrl(wallpaper, customWallpaper, resolvedMode);

  useEffect(() => {
    const root = document.documentElement;
    applyTokensToElement(root, tokens, resolvedMode, state.preset, surfaceStyle);
    root.dataset.zcBorders = showBorders ? "true" : "false";
    root.classList.toggle("zc-borders", showBorders);
    root.dataset.zcRadius = radiusScale;
    root.dataset.zcWallpaper = activeWallpaperUrl ? "true" : "false";
    root.style.setProperty(
      "--zc-wallpaper",
      activeWallpaperUrl ? `url("${activeWallpaperUrl}")` : "none"
    );

    if (sidebarMode === "dark") {
      root.style.setProperty("--zc-menu-bg", "#0f172a");
      root.style.setProperty("--zc-menu-fg", "#e2e8f0");
      root.style.setProperty("--zc-menu-section-fg", "#94a3b8");
      root.style.setProperty("--zc-menu-hover-bg", "rgba(255, 255, 255, 0.08)");
      root.style.setProperty("--zc-menu-hover-fg", "#ffffff");
      root.style.setProperty("--zc-menu-active-bg", tokens.primary);
      root.style.setProperty("--zc-menu-active-fg", "#ffffff");
    } else if (sidebarMode === "light") {
      root.style.setProperty("--zc-menu-bg", "#ffffff");
      root.style.setProperty("--zc-menu-fg", "#18181b");
      root.style.setProperty("--zc-menu-section-fg", "#64748b");
      root.style.setProperty("--zc-menu-hover-bg", tokens.primary50);
      root.style.setProperty("--zc-menu-hover-fg", tokens.primary700);
      root.style.setProperty("--zc-menu-active-bg", tokens.primarySoft);
      root.style.setProperty("--zc-menu-active-fg", tokens.primarySoftFg);
    } else if (sidebarMode === "custom") {
      const hex = normalizeHex(sidebarColor) || "#0945a6";
      const isDarkBg = getLuminance(hex) < 0.4;
      root.style.setProperty("--zc-menu-bg", hex);
      if (isDarkBg) {
        const isZobClinicBlue = hex.toLowerCase() === "#0945a6" && state.preset === "zobclinic";
        root.style.setProperty("--zc-menu-fg", "#f1f5f9");
        root.style.setProperty("--zc-menu-section-fg", "rgba(255, 255, 255, 0.65)");
        root.style.setProperty("--zc-menu-hover-bg", "rgba(255, 255, 255, 0.12)");
        root.style.setProperty("--zc-menu-hover-fg", "#ffffff");
        root.style.setProperty(
          "--zc-menu-active-bg",
          isZobClinicBlue ? "#e50011" : "rgba(255, 255, 255, 0.2)"
        );
        root.style.setProperty("--zc-menu-active-fg", "#ffffff");
      } else {
        root.style.setProperty("--zc-menu-fg", "#18181b");
        root.style.setProperty("--zc-menu-section-fg", "#52525b");
        root.style.setProperty("--zc-menu-hover-bg", "rgba(0, 0, 0, 0.06)");
        root.style.setProperty("--zc-menu-hover-fg", "#09090b");
        root.style.setProperty("--zc-menu-active-bg", tokens.primary);
        root.style.setProperty("--zc-menu-active-fg", "#ffffff");
      }
    } else {
      root.style.setProperty("--zc-menu-fg", tokens.fgMuted);
    }
  }, [
    tokens,
    resolvedMode,
    state.preset,
    surfaceStyle,
    radiusScale,
    sidebarMode,
    sidebarColor,
    showBorders,
    activeWallpaperUrl,
  ]);

  const updateState = useCallback(
    (updater: (prev: PersistedThemeState) => PersistedThemeState) => {
      setState((prev) => {
        const next = updater(prev);
        writeStoredTheme(storageKey, next);
        return next;
      });
    },
    [storageKey]
  );

  const setMode = useCallback(
    (mode: ThemeMode) => {
      updateState((prev) => ({ ...prev, mode }));
    },
    [updateState]
  );

  const toggleMode = useCallback(() => {
    updateState((prev) => {
      const currentResolved =
        prev.mode === "system" ? (systemDark ? "dark" : "light") : prev.mode;
      return {
        ...prev,
        mode: currentResolved === "dark" ? "light" : "dark",
      };
    });
  }, [updateState, systemDark]);

  const setPreset = useCallback(
    (presetId: string) => {
      updateState((prev) => ({
        ...prev,
        preset: presetId,
        primaryColor: null,
      }));
    },
    [updateState]
  );

  const setSurfaceStyle = useCallback(
    (nextStyle: ThemeSurfaceStyle) => {
      updateState((prev) => {
        const isGlass = nextStyle === "glassmorphism" || nextStyle === "liquid-glass";
        const prevWp = prev.wallpaper ?? "none";
        const nextWp = isGlass && prevWp === "none" ? DEFAULT_GLASS_WALLPAPER_ID : prevWp;
        return {
          ...prev,
          surfaceStyle: nextStyle,
          wallpaper: nextWp,
        };
      });
    },
    [updateState]
  );

  const setRadiusScale = useCallback(
    (nextRadius: ThemeRadiusScale) => {
      updateState((prev) => ({
        ...prev,
        radiusScale: nextRadius,
      }));
    },
    [updateState]
  );

  const setWallpaper = useCallback(
    (wallpaperId: string) => {
      updateState((prev) => ({
        ...prev,
        wallpaper: wallpaperId,
      }));
    },
    [updateState]
  );

  const setCustomWallpaper = useCallback(
    (dataUrlOrUrl: string | null) => {
      updateState((prev) => ({
        ...prev,
        customWallpaper: dataUrlOrUrl,
        wallpaper: dataUrlOrUrl ? "custom" : "none",
      }));
    },
    [updateState]
  );

  const setPrimaryColor = useCallback(
    (hex: string) => {
      const normalized = normalizeHex(hex);
      if (!normalized) return;
      updateState((prev) => ({
        ...prev,
        primaryColor: normalized,
      }));
    },
    [updateState]
  );

  const setSidebarMode = useCallback(
    (nextMode: SidebarColorMode) => {
      updateState((prev) => ({
        ...prev,
        sidebarMode: nextMode,
      }));
    },
    [updateState]
  );

  const setSidebarColor = useCallback(
    (hex: string) => {
      const normalized = normalizeHex(hex);
      if (!normalized) return;
      updateState((prev) => ({
        ...prev,
        sidebarMode: "custom",
        sidebarColor: normalized,
      }));
    },
    [updateState]
  );

  const setShowBorders = useCallback(
    (show: boolean) => {
      updateState((prev) => ({
        ...prev,
        showBorders: Boolean(show),
      }));
    },
    [updateState]
  );

  const toggleBorders = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      showBorders: !Boolean(prev.showBorders),
    }));
  }, [updateState]);

  const setCustomTokens = useCallback(
    (customTokens: {
      light?: PartialThemeTokens;
      dark?: PartialThemeTokens;
    }) => {
      updateState((prev) => ({
        ...prev,
        customTokens,
      }));
    },
    [updateState]
  );

  const registerPreset = useCallback(
    (newPreset: ThemePreset, activate = true) => {
      setDynamicPresets((prev) => {
        const filtered = prev.filter((p) => p.id !== newPreset.id);
        return [...filtered, newPreset];
      });
      if (activate) {
        updateState((prev) => ({
          ...prev,
          preset: newPreset.id,
          primaryColor: null,
        }));
      }
    },
    [updateState]
  );

  const applyTheme = useCallback(
    (config: ThemeConfigInput) => {
      updateState((prev) => ({
        mode: config.mode ?? prev.mode,
        preset: config.preset ?? prev.preset,
        surfaceStyle: config.surfaceStyle ?? prev.surfaceStyle,
        radiusScale: config.radiusScale ?? prev.radiusScale,
        primaryColor:
          config.primaryColor !== undefined
            ? config.primaryColor
              ? normalizeHex(config.primaryColor)
              : null
            : prev.primaryColor,
        showBorders: config.showBorders ?? prev.showBorders,
        sidebarMode: config.sidebarMode ?? prev.sidebarMode,
        sidebarColor:
          config.sidebarColor !== undefined
            ? normalizeHex(config.sidebarColor) || prev.sidebarColor
            : prev.sidebarColor,
        wallpaper: config.wallpaper ?? prev.wallpaper,
        customWallpaper:
          config.customWallpaper !== undefined
            ? config.customWallpaper
            : prev.customWallpaper,
        customTokens: config.customTokens ?? prev.customTokens,
      }));
    },
    [updateState]
  );

  const resetTheme = useCallback(() => {
    const initial: PersistedThemeState = {
      mode: defaultMode,
      preset: defaultPreset,
      surfaceStyle: defaultSurfaceStyle,
      radiusScale: defaultRadiusScale,
      primaryColor: defaultPrimaryColor,
      sidebarMode: defaultSidebarMode,
      sidebarColor: defaultSidebarColor,
      showBorders: defaultShowBorders,
      wallpaper:
        defaultSurfaceStyle === "glassmorphism" || defaultSurfaceStyle === "liquid-glass"
          ? DEFAULT_GLASS_WALLPAPER_ID
          : defaultWallpaper,
      customWallpaper: null,
      customTokens: undefined,
    };
    setState(initial);
    writeStoredTheme(storageKey, initial);
  }, [
    defaultMode,
    defaultPreset,
    defaultSurfaceStyle,
    defaultRadiusScale,
    defaultPrimaryColor,
    defaultSidebarMode,
    defaultSidebarColor,
    defaultShowBorders,
    defaultWallpaper,
    storageKey,
  ]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode: state.mode,
      resolvedMode,
      preset: state.preset,
      presets: allPresets,
      surfaceStyle,
      radiusScale,
      primaryColor: tokens.primary,
      isCustomPrimary: Boolean(state.primaryColor),
      sidebarMode,
      sidebarColor,
      showBorders,
      wallpaper,
      wallpapers: WALLPAPERS,
      customWallpaper,
      activeWallpaperUrl,
      tokens,
      setMode,
      toggleMode,
      setPreset,
      setSurfaceStyle,
      setRadiusScale,
      setPrimaryColor,
      setSidebarMode,
      setSidebarColor,
      setShowBorders,
      toggleBorders,
      setWallpaper,
      setCustomWallpaper,
      setCustomTokens,
      registerPreset,
      applyTheme,
      resetTheme,
    }),
    [
      state.mode,
      state.preset,
      surfaceStyle,
      radiusScale,
      state.primaryColor,
      sidebarMode,
      sidebarColor,
      showBorders,
      wallpaper,
      customWallpaper,
      activeWallpaperUrl,
      resolvedMode,
      allPresets,
      tokens,
      setMode,
      toggleMode,
      setPreset,
      setSurfaceStyle,
      setRadiusScale,
      setPrimaryColor,
      setSidebarMode,
      setSidebarColor,
      setShowBorders,
      toggleBorders,
      setWallpaper,
      setCustomWallpaper,
      setCustomTokens,
      registerPreset,
      applyTheme,
      resetTheme,
    ]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a <ThemeProvider />");
  }
  return ctx;
}
