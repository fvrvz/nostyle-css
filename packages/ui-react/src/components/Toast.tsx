import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode
} from "react";
import { X } from "lucide";
import {
  createToastStore,
  type ToastInput,
  type ToastStore
} from "@fayso/ui-core/machines/toast";
import { Button } from "./Button.js";
import { Icon } from "./Icon.js";

const ToastContext = createContext<ToastStore | null>(null);

export interface ToastProviderProps {
  defaultDurationMs?: number;
  children: ReactNode;
}

/**
 * Provides a centralized Toast store and polite live region (MWG accessibility §8).
 */
export function ToastProvider({
  defaultDurationMs = 4500,
  children
}: ToastProviderProps) {
  const store = useMemo(
    () => createToastStore(defaultDurationMs),
    [defaultDurationMs]
  );

  const state = useSyncExternalStore(
    store.subscribe,
    store.getState,
    store.getState
  );

  return (
    <ToastContext.Provider value={store}>
      {children}
      <div
        className="toast-region"
        role="region"
        aria-label="Notifications"
        aria-live="polite"
      >
        {state.toasts.map((t) => (
          <div key={t.id} className="toast" data-variant={t.variant}>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm">{t.title}</div>
              {t.description ? (
                <div className="text-sm text-muted">{t.description}</div>
              ) : null}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Dismiss ${t.title}`}
              onClick={() => store.dismiss(t.id)}
            >
              <Icon icon={X} size={15} />
            </Button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/**
 * Hook to push or dismiss notifications from anywhere inside <ToastProvider>.
 */
export function useToast(): {
  toast: (input: ToastInput) => string;
  dismiss: (id: string) => void;
  clear: () => void;
} {
  const store = useContext(ToastContext);
  if (!store) {
    throw new Error("useToast must be used within a <ToastProvider>");
  }
  return {
    toast: store.push,
    dismiss: store.dismiss,
    clear: store.clear
  };
}
