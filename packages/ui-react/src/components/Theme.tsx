import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode
} from "react";
import {
  createThemeService,
  type ThemeMode,
  type ThemeService,
  type ThemeState
} from "@fayso/ui-core/theme";

const ThemeContext = createContext<ThemeService | null>(null);

export interface ThemeProviderProps {
  defaultMode?: ThemeMode;
  storageKey?: string;
  children: ReactNode;
}

/**
 * Provides a scoped NoStyle ThemeService for React applications.
 */
export function ThemeProvider({
  defaultMode = "system",
  storageKey,
  children
}: ThemeProviderProps) {
  const service = useMemo(
    () =>
      createThemeService({
        defaultMode,
        ...(storageKey !== undefined ? { storageKey } : {})
      }),
    [defaultMode, storageKey]
  );

  return (
    <ThemeContext.Provider value={service}>{children}</ThemeContext.Provider>
  );
}

/**
 * Hook to read and mutate the active NoStyle theme mode and CSS tokens.
 */
export function useTheme(): ThemeState &
  Pick<
    ThemeService,
    | "setMode"
    | "toggleMode"
    | "setPrimaryColor"
    | "setTokens"
    | "applyPreset"
    | "resetTokens"
  > {
  const service = useContext(ThemeContext);
  if (!service) {
    throw new Error("useTheme must be used within a <ThemeProvider>");
  }
  const state = useSyncExternalStore(
    service.subscribe,
    service.getState,
    service.getState
  );
  return {
    ...state,
    setMode: service.setMode,
    toggleMode: service.toggleMode,
    setPrimaryColor: service.setPrimaryColor,
    setTokens: service.setTokens,
    applyPreset: service.applyPreset,
    resetTokens: service.resetTokens
  };
}
