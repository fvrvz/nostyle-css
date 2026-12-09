import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

export interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
}

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "required" | "className">,
    FieldProps {}

/**
 * Accessible labeled text input with explicit for/id association and aria-describedby hints/errors.
 */
export function Input({
  id,
  label,
  hint,
  error,
  required,
  className,
  ...rest
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`stack stack-sm ${className ?? ""}`.trim()}>
      <label htmlFor={inputId} className="font-medium text-sm">
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {hint ? (
        <span id={hintId} className="text-sm text-muted">
          {hint}
        </span>
      ) : null}
      <input
        id={inputId}
        className="input"
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {error ? (
        <span id={errorId} role="status" className="text-sm text-danger">
          {error}
        </span>
      ) : null}
    </div>
  );
}

export interface TextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "required" | "className">,
    FieldProps {}

/**
 * Accessible labeled textarea with explicit for/id association and aria-describedby hints/errors.
 */
export function Textarea({
  id,
  label,
  hint,
  error,
  required,
  className,
  ...rest
}: TextareaProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`stack stack-sm ${className ?? ""}`.trim()}>
      <label htmlFor={inputId} className="font-medium text-sm">
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {hint ? (
        <span id={hintId} className="text-sm text-muted">
          {hint}
        </span>
      ) : null}
      <textarea
        id={inputId}
        className="textarea"
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {error ? (
        <span id={errorId} role="status" className="text-sm text-danger">
          {error}
        </span>
      ) : null}
    </div>
  );
}
