import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";
import { Spinner } from "./Spinner.js";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "success"
  | "warning"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  /** Keeps the button focusable while preventing activation (MWG aria-disabled pattern). */
  ariaDisabled?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

/**
 * Accessible native <button> component. Defaults to type="button" to prevent accidental form submits.
 */
export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  ariaDisabled = false,
  type = "button",
  className,
  disabled,
  leftIcon,
  rightIcon,
  children,
  onClick,
  ...rest
}: ButtonProps) {
  const isBlocked = Boolean(disabled || ariaDisabled || loading);
  const sizeClass = size === "md" ? "" : `btn-${size}`;
  const classes = ["btn", `btn-${variant}`, sizeClass, className]
    .filter(Boolean)
    .join(" ");

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (isBlocked) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      aria-disabled={ariaDisabled || loading ? true : undefined}
      aria-busy={loading ? true : undefined}
      onClick={handleClick}
      {...rest}
    >
      {loading ? <Spinner size="sm" color="current" /> : leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
