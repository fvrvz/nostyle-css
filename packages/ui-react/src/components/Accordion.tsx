import { useId, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { ChevronDown } from "lucide";
import { createAccordionController } from "@fayso/ui-core/machines/accordion";
import { Icon, type ReactIconInput } from "./Icon.js";

export interface AccordionItemDef {
  value: string;
  title: string;
  content: ReactNode;
  disabled?: boolean;
  defaultOpen?: boolean;
}

export interface NativeAccordionProps {
  ariaLabel?: string;
  /** Optional group name for mutually exclusive <details> items. */
  exclusiveName?: string;
  items: AccordionItemDef[];
  chevronIcon?: ReactIconInput;
  className?: string;
}

/**
 * Zero-JS native <details>/<summary> Accordion following Modern Web Guidance.
 * Note: Never nests headings inside <summary>.
 */
export function NativeAccordion({
  ariaLabel,
  exclusiveName,
  items,
  chevronIcon = ChevronDown,
  className
}: NativeAccordionProps) {
  return (
    <section
      aria-label={ariaLabel}
      className={`accordion ${className ?? ""}`.trim()}
    >
      {items.map((item) => (
        <details
          key={item.value}
          name={exclusiveName}
          open={item.defaultOpen}
        >
          <summary>
            <span>{item.title}</span>
            <Icon icon={chevronIcon} size={16} />
          </summary>
          <div>{item.content}</div>
        </details>
      ))}
    </section>
  );
}

export interface AccordionProps {
  ariaLabel?: string;
  items: AccordionItemDef[];
  multiple?: boolean;
  defaultValue?: string[];
  headingLevel?: "h2" | "h3" | "h4";
  chevronIcon?: ReactIconInput;
  className?: string;
}

/**
 * Custom ARIA Accordion for sections requiring heading-level navigation (MWG custom accordion pattern).
 */
export function Accordion({
  ariaLabel,
  items,
  multiple = false,
  defaultValue,
  headingLevel: Heading = "h3",
  chevronIcon = ChevronDown,
  className
}: AccordionProps) {
  const id = useId();
  const controller = useMemo(
    () =>
      createAccordionController({
        id,
        multiple,
        ...(defaultValue !== undefined ? { defaultValue } : {})
      }),
    [id, multiple]
  );

  useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState
  );

  return (
    <section
      aria-label={ariaLabel}
      className={`accordion ${className ?? ""}`.trim()}
    >
      {items.map((item) => {
        const triggerProps = controller.getTriggerProps(item.value, item.disabled);
        const contentProps = controller.getContentProps(item.value);
        return (
          <div key={item.value} className="accordion-item">
            <Heading className="m-0">
              <button
                type="button"
                {...triggerProps}
                disabled={item.disabled}
                className="accordion-trigger"
                onClick={() => controller.toggle(item.value)}
              >
                <span>{item.title}</span>
                <Icon icon={chevronIcon} size={16} />
              </button>
            </Heading>
            <div {...contentProps} className="accordion-content">
              {item.content}
            </div>
          </div>
        );
      })}
    </section>
  );
}
