import React, { useId } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      containerClassName,
      label,
      hint,
      error,
      leftIcon,
      rightIcon,
      id,
      type = "text",
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const messageId = `${inputId}-message`;

    return (
      <div className={cn("w-full space-y-1.5", containerClassName)}>
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-medium text-[var(--foreground)]"
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <span className="pointer-events-none absolute left-3 text-[var(--muted-foreground)] flex items-center">
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            type={type}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={error || hint ? messageId : undefined}
            className={cn(
              "h-9 w-full rounded-lg border bg-[var(--card)] px-3 text-sm text-[var(--foreground)]",
              "placeholder:text-slate-400 transition-all duration-150",
              "focus:outline-none focus:ring-2",
              error
                ? "border-rose-300 focus:border-rose-500 focus:ring-rose-500/15"
                : "border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/15 hover:border-[var(--border-strong)]",
              "disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)] disabled:opacity-60",
              Boolean(leftIcon) && "pl-9",
              Boolean(rightIcon) && "pr-9",
              className
            )}
            {...props}
          />
          {rightIcon && (
            <span className="absolute right-3 text-[var(--muted-foreground)] flex items-center">
              {rightIcon}
            </span>
          )}
        </div>

        {(error || hint) && (
          <p
            id={messageId}
            className={cn(
              "text-xs",
              error ? "text-rose-600 font-medium" : "text-[var(--muted-foreground)]"
            )}
          >
            {error || hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
