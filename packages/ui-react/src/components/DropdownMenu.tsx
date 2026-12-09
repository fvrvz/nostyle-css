import { useId, useMemo, useSyncExternalStore } from "react";
import { ChevronDown } from "lucide";
import {
  createDropdownMenuController,
  type MenuItem
} from "@fayso/ui-core/machines/menu";
import { Button } from "./Button.js";
import { Icon, type ReactIconInput } from "./Icon.js";

export type { MenuItem };

export interface DropdownMenuProps {
  label: string;
  items: MenuItem[];
  chevronIcon?: ReactIconInput;
  className?: string;
}

/**
 * Accessible WAI-ARIA DropdownMenu implementing full role="menu" keyboard navigation.
 */
export function DropdownMenu({
  label,
  items,
  chevronIcon = ChevronDown,
  className
}: DropdownMenuProps) {
  const id = useId();
  const controller = useMemo(
    () => createDropdownMenuController({ id, items }),
    [id, items]
  );

  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState
  );

  const triggerProps = controller.getTriggerProps();
  const menuProps = controller.getMenuProps();

  return (
    <div className={`relative inline-block ${className ?? ""}`.trim()}>
      <Button
        {...triggerProps}
        variant="secondary"
        rightIcon={<Icon icon={chevronIcon} size={15} />}
        onClick={() => controller.toggle()}
        onKeyDown={(e) => {
          if (["ArrowDown", "ArrowUp", "Home", "End", "Enter", "Escape"].includes(e.key)) {
            e.preventDefault();
            controller.handleKeyDown(e.key);
          }
        }}
      >
        {label}
      </Button>
      {state.open ? (
        <div {...menuProps} className="select-content mt-1 min-w-44">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              data-highlighted={state.highlightedIndex === idx ? "true" : undefined}
              className="select-item w-full border-0 bg-transparent text-left"
              onClick={() => controller.selectIndex(idx)}
            >
              <span>{item.label}</span>
              {item.shortcut ? <kbd className="kbd">{item.shortcut}</kbd> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
