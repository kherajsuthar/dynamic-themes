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
import { normalizeHex } from "./colorUtils";
import { DEFAULT_PRESETS } from "./presets";
import { applyTokensToElement, resolveThemeTokens } from "./tokens";
import type {
  PartialThemeTokens,
  ResolvedThemeMode,
  ThemeConfigInput,
  ThemeContextValue,
  ThemeMode,
  ThemePreset,
} from "./types";

const DEFAULT_STORAGE_KEY = "zobclinic-theme";

interface PersistedThemeState {
  mode: ThemeMode;
  preset: string;
  primaryColor: string | null;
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
  defaultPrimaryColor?: string | null;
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
  defaultPrimaryColor = null,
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
        primaryColor: stored.primaryColor ?? defaultPrimaryColor,
        customTokens: stored.customTokens,
      };
    }
    return {
      mode: defaultMode,
      preset: defaultPreset,
      primaryColor: defaultPrimaryColor,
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

  const tokens = useMemo(
    () =>
      resolveThemeTokens({
        mode: resolvedMode,
        presetId: state.preset,
        presets: allPresets,
        customPrimaryColor: state.primaryColor,
        customTokens: state.customTokens,
      }),
    [resolvedMode, state.preset, allPresets, state.primaryColor, state.customTokens]
  );

  useEffect(() => {
    applyTokensToElement(
      document.documentElement,
      tokens,
      resolvedMode,
      state.preset
    );
  }, [tokens, resolvedMode, state.preset]);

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
        primaryColor:
          config.primaryColor !== undefined
            ? config.primaryColor
              ? normalizeHex(config.primaryColor)
              : null
            : prev.primaryColor,
        customTokens: config.customTokens ?? prev.customTokens,
      }));
    },
    [updateState]
  );

  const resetTheme = useCallback(() => {
    const initial: PersistedThemeState = {
      mode: defaultMode,
      preset: defaultPreset,
      primaryColor: defaultPrimaryColor,
      customTokens: undefined,
    };
    setState(initial);
    writeStoredTheme(storageKey, initial);
  }, [defaultMode, defaultPreset, defaultPrimaryColor, storageKey]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode: state.mode,
      resolvedMode,
      preset: state.preset,
      presets: allPresets,
      primaryColor: tokens.primary,
      isCustomPrimary: Boolean(state.primaryColor),
      tokens,
      setMode,
      toggleMode,
      setPreset,
      setPrimaryColor,
      setCustomTokens,
      registerPreset,
      applyTheme,
      resetTheme,
    }),
    [
      state.mode,
      state.preset,
      state.primaryColor,
      resolvedMode,
      allPresets,
      tokens,
      setMode,
      toggleMode,
      setPreset,
      setPrimaryColor,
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
