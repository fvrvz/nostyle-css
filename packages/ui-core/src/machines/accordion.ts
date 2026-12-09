import { createId } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "./store.js";

export interface AccordionState {
  expandedValues: string[];
  multiple: boolean;
}

export interface AccordionOptions {
  id?: string;
  defaultValue?: string[];
  multiple?: boolean;
  collapsible?: boolean;
  onValueChange?: (values: string[]) => void;
}

export interface AccordionController extends SubscribableStore<AccordionState> {
  readonly id: string;
  toggle: (value: string) => void;
  expand: (value: string) => void;
  collapse: (value: string) => void;
  isExpanded: (value: string) => boolean;
  getTriggerProps: (value: string, disabled?: boolean) => {
    id: string;
    "aria-expanded": boolean;
    "aria-controls": string;
    "aria-disabled": boolean | undefined;
    "data-state": "open" | "closed";
  };
  getContentProps: (value: string) => {
    id: string;
    role: "region";
    "aria-labelledby": string;
    hidden: boolean;
    "data-state": "open" | "closed";
  };
}

/**
 * Creates a headless WAI-ARIA Accordion controller supporting single or multiple expanded items.
 */
export function createAccordionController(
  options: AccordionOptions = {}
): AccordionController {
  const id = options.id ?? createId("ns-accordion");
  const multiple = options.multiple ?? false;
  const collapsible = options.collapsible ?? true;

  const store = createStore<AccordionState>({
    expandedValues: options.defaultValue ?? [],
    multiple
  });

  const isExpanded = (value: string): boolean =>
    store.getState().expandedValues.includes(value);

  const expand = (value: string): void => {
    const prev = store.getState().expandedValues;
    if (prev.includes(value)) return;
    const next = multiple ? [...prev, value] : [value];
    store.setState((s) => ({ ...s, expandedValues: next }));
    options.onValueChange?.(next);
  };

  const collapse = (value: string): void => {
    const prev = store.getState().expandedValues;
    if (!prev.includes(value)) return;
    if (!multiple && !collapsible && prev.length === 1) return;
    const next = prev.filter((v) => v !== value);
    store.setState((s) => ({ ...s, expandedValues: next }));
    options.onValueChange?.(next);
  };

  const toggle = (value: string): void => {
    if (isExpanded(value)) collapse(value);
    else expand(value);
  };

  const getTriggerProps = (value: string, disabled?: boolean) => {
    const open = isExpanded(value);
    return {
      id: `${id}-trigger-${value}`,
      "aria-expanded": open,
      "aria-controls": `${id}-content-${value}`,
      "aria-disabled": disabled ? true : undefined,
      "data-state": (open ? "open" : "closed") as "open" | "closed"
    };
  };

  const getContentProps = (value: string) => {
    const open = isExpanded(value);
    return {
      id: `${id}-content-${value}`,
      role: "region" as const,
      "aria-labelledby": `${id}-trigger-${value}`,
      hidden: !open,
      "data-state": (open ? "open" : "closed") as "open" | "closed"
    };
  };

  return {
    id,
    getState: store.getState,
    subscribe: store.subscribe,
    toggle,
    expand,
    collapse,
    isExpanded,
    getTriggerProps,
    getContentProps
  };
}
