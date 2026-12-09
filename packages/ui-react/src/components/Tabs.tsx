import { useId, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { createTabsController, type TabItem } from "@fayso/ui-core/machines/tabs";

export interface TabDefinition extends TabItem {
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  ariaLabel: string;
  items: TabDefinition[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

/**
 * Accessible WAI-ARIA Tabs component with single-row scroll and border indicator (MWG tabs guide).
 */
export function Tabs({
  ariaLabel,
  items,
  value,
  defaultValue,
  onValueChange,
  className
}: TabsProps) {
  const id = useId();
  const controller = useMemo(
    () =>
      createTabsController({
        id,
        items: items.map((i) => ({
          value: i.value,
          ...(i.disabled !== undefined ? { disabled: i.disabled } : {})
        })),
        ...(defaultValue !== undefined ? { defaultValue } : {}),
        ...(onValueChange !== undefined ? { onValueChange } : {})
      }),
    [id, items]
  );

  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState
  );

  const activeValue = value ?? state.value;

  return (
    <div className={`stack ${className ?? ""}`.trim()}>
      <div
        {...controller.getTabListProps()}
        aria-label={ariaLabel}
        className="tab-list"
      >
        {items.map((item) => {
          const props = controller.getTabProps(item.value, item.disabled);
          const isSelected = activeValue === item.value;
          return (
            <button
              key={item.value}
              type="button"
              {...props}
              aria-selected={isSelected}
              data-state={isSelected ? "active" : "inactive"}
              tabIndex={isSelected ? 0 : -1}
              className="tab"
              disabled={item.disabled}
              onClick={() => {
                if (item.disabled) return;
                if (value !== undefined) onValueChange?.(item.value);
                else controller.select(item.value);
              }}
              onKeyDown={(e) => {
                const next = controller.handleKeyDown(e.key, activeValue);
                if (next && value !== undefined) {
                  onValueChange?.(next);
                }
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) => {
        const panelProps = controller.getPanelProps(item.value);
        const isActive = activeValue === item.value;
        return (
          <div
            key={item.value}
            {...panelProps}
            hidden={!isActive}
            tabIndex={isActive ? 0 : undefined}
          >
            {item.content}
          </div>
        );
      })}
    </div>
  );
}
