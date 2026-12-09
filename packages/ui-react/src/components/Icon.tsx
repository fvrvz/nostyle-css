import { createContext, useContext, type ReactNode } from "react";
import {
  defaultIconRegistry,
  type IconRegistry,
  type LucideIconNode
} from "@fayso/ui-core/icons";

export type ReactIconInput = LucideIconNode | ReactNode;

const IconRegistryContext = createContext<IconRegistry<ReactNode>>(
  defaultIconRegistry as IconRegistry<ReactNode>
);

export interface IconProviderProps {
  registry: IconRegistry<ReactNode>;
  children: ReactNode;
}

/**
 * Provides a scoped icon registry for overriding default Lucide or custom icons.
 */
export function IconProvider({ registry, children }: IconProviderProps) {
  return (
    <IconRegistryContext.Provider value={registry}>
      {children}
    </IconRegistryContext.Provider>
  );
}

export interface IconProps {
  /** Registered icon name in IconRegistry. */
  name?: string;
  /** Direct Lucide IconNode or custom ReactNode override. */
  icon?: ReactIconInput;
  /** Pixel size for SVG rendering. Defaults to 18. */
  size?: number | string;
  /** Stroke width for Lucide icons. Defaults to 2. */
  strokeWidth?: number;
  className?: string;
  /** Accessible label. When omitted, the SVG is marked aria-hidden="true". */
  ariaLabel?: string;
}

function renderLucideNode(
  node: LucideIconNode,
  size: number | string,
  strokeWidth: number,
  className: string | undefined,
  ariaLabel: string | undefined
) {
  const a11yProps = ariaLabel
    ? { role: "img" as const, "aria-label": ariaLabel }
    : { "aria-hidden": true as const };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...a11yProps}
    >
      {node.map(([Tag, attrs], idx) => {
        const SvgTag = Tag as keyof React.JSX.IntrinsicElements;
        return <SvgTag key={idx} {...(attrs as Record<string, unknown>)} />;
      })}
    </svg>
  );
}

/**
 * Renders a Lucide icon node, registered icon by name, or inline custom ReactNode.
 * Follows Modern Web Guidance for accessible decorative vs. informative SVGs.
 */
export function Icon({
  name,
  icon,
  size = 18,
  strokeWidth = 2,
  className,
  ariaLabel
}: IconProps) {
  const registry = useContext(IconRegistryContext);

  if (icon !== undefined) {
    if (Array.isArray(icon)) {
      return renderLucideNode(
        icon as LucideIconNode,
        size,
        strokeWidth,
        className,
        ariaLabel
      );
    }
    return (
      <span
        className={className}
        style={{ display: "inline-flex", alignItems: "center" }}
        {...(ariaLabel
          ? { role: "img", "aria-label": ariaLabel }
          : { "aria-hidden": true })}
      >
        {icon}
      </span>
    );
  }

  if (!name) return null;
  const entry = registry.get(name);
  if (!entry) return null;

  if (entry.kind === "lucide") {
    return renderLucideNode(entry.node, size, strokeWidth, className, ariaLabel);
  }

  if (entry.kind === "component") {
    return (
      <span
        className={className}
        style={{ display: "inline-flex", alignItems: "center" }}
        {...(ariaLabel
          ? { role: "img", "aria-label": ariaLabel }
          : { "aria-hidden": true })}
      >
        {entry.component}
      </span>
    );
  }

  return (
    <span
      className={className}
      style={{ display: "inline-flex", alignItems: "center" }}
      {...(ariaLabel
        ? { role: "img", "aria-label": ariaLabel }
        : { "aria-hidden": true })}
      dangerouslySetInnerHTML={{ __html: entry.svg }}
    />
  );
}
