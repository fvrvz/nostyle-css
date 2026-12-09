import { createStore, type SubscribableStore } from "../machines/store.js";

export type ThemeMode = "light" | "dark" | "system";
export type ResolvedThemeMode = "light" | "dark";

export interface ThemePreset {
  name: string;
  primary: string;
  accent?: string;
}

export const THEME_PRESETS: Record<string, ThemePreset> = {
  ocean: { name: "Ocean", primary: "#2563eb", accent: "#0ea5e9" },
  emerald: { name: "Emerald", primary: "#059669", accent: "#10b981" },
  violet: { name: "Violet", primary: "#7c3aed", accent: "#a855f7" },
  rose: { name: "Rose", primary: "#e11d48", accent: "#f43f5e" },
  amber: { name: "Amber", primary: "#d97706", accent: "#f59e0b" }
};

export interface ThemeState {
  mode: ThemeMode;
  resolvedMode: ResolvedThemeMode;
  primary: string | null;
  tokens: Record<string, string>;
}

export interface ThemeServiceOptions {
  defaultMode?: ThemeMode;
  storageKey?: string;
  target?: HTMLElement | null;
}

export interface ThemeService extends SubscribableStore<ThemeState> {
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  setPrimaryColor: (color: string) => void;
  setTokens: (tokens: Record<string, string>) => void;
  applyPreset: (presetName: keyof typeof THEME_PRESETS | string) => void;
  resetTokens: () => void;
  destroy: () => void;
}

function getSystemMode(): ResolvedThemeMode {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return "light";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function syncColorSchemeMeta(mode: ThemeMode): void {
  if (typeof document === "undefined") return;
  let meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "color-scheme";
    document.head?.appendChild(meta);
  }
  meta.content = mode === "system" ? "light dark" : mode;
}

/**
 * Creates a framework-agnostic ThemeService managing light/dark/system mode,
 * <meta name="color-scheme">, localStorage persistence, and dynamic --ns-* CSS tokens.
 */
export function createThemeService(
  options: ThemeServiceOptions = {}
): ThemeService {
  const storageKey = options.storageKey ?? "ns-theme";
  const target =
    options.target ??
    (typeof document !== "undefined" ? document.documentElement : null);

  let initialMode: ThemeMode = options.defaultMode ?? "system";
  if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
    const stored = localStorage.getItem(storageKey);
    if (stored === "light" || stored === "dark" || stored === "system") {
      initialMode = stored;
    }
  }

  const resolve = (m: ThemeMode): ResolvedThemeMode =>
    m === "system" ? getSystemMode() : m;

  const store = createStore<ThemeState>({
    mode: initialMode,
    resolvedMode: resolve(initialMode),
    primary: null,
    tokens: {}
  });

  const applyModeToDom = (mode: ThemeMode) => {
    if (target) {
      if (mode === "system") {
        target.removeAttribute("data-theme");
      } else {
        target.setAttribute("data-theme", mode);
      }
    }
    syncColorSchemeMeta(mode);
  };

  applyModeToDom(initialMode);

  let mediaQuery: MediaQueryList | null = null;
  const handleMediaChange = () => {
    const s = store.getState();
    if (s.mode === "system") {
      store.setState({ ...s, resolvedMode: getSystemMode() });
    }
  };

  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    mediaQuery.addEventListener?.("change", handleMediaChange);
  }

  const setMode = (mode: ThemeMode) => {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(storageKey, mode);
    }
    applyModeToDom(mode);
    store.setState((s) => ({
      ...s,
      mode,
      resolvedMode: resolve(mode)
    }));
  };

  const toggleMode = () => {
    const current = store.getState().resolvedMode;
    setMode(current === "dark" ? "light" : "dark");
  };

  const setTokens = (tokens: Record<string, string>) => {
    if (target) {
      for (const [key, val] of Object.entries(tokens)) {
        const cssVar = key.startsWith("--") ? key : `--${key}`;
        target.style.setProperty(cssVar, val);
      }
    }
    store.setState((s) => ({
      ...s,
      tokens: { ...s.tokens, ...tokens }
    }));
  };

  const setPrimaryColor = (color: string) => {
    setTokens({ "--ns-primary": color });
    store.setState((s) => ({ ...s, primary: color }));
  };

  const applyPreset = (presetName: string) => {
    const preset = THEME_PRESETS[presetName];
    if (!preset) return;
    setTokens({
      "--ns-primary": preset.primary,
      ...(preset.accent ? { "--ns-accent": preset.accent } : {})
    });
    store.setState((s) => ({ ...s, primary: preset.primary }));
  };

  const resetTokens = () => {
    const currentTokens = store.getState().tokens;
    if (target) {
      for (const key of Object.keys(currentTokens)) {
        const cssVar = key.startsWith("--") ? key : `--${key}`;
        target.style.removeProperty(cssVar);
      }
    }
    store.setState((s) => ({ ...s, primary: null, tokens: {} }));
  };

  const destroy = () => {
    mediaQuery?.removeEventListener?.("change", handleMediaChange);
  };

  return {
    getState: store.getState,
    subscribe: store.subscribe,
    setMode,
    toggleMode,
    setPrimaryColor,
    setTokens,
    applyPreset,
    resetTokens,
    destroy
  };
}
