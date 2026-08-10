import { cn } from "@/lib/clsx";
import { Asterisk } from "lucide-react";
import { ComponentPropsWithRef, ReactNode, useId } from "react";

type UiTextAreaProps = Omit<ComponentPropsWithRef<"textarea">, "size"> & {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  inputClassName?: string;
  wrapperClassName?: string;
};

const UiTextArea = ({
  id,
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  className,
  inputClassName,
  wrapperClassName,
  required,
  disabled,
  ...props
}: UiTextAreaProps) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = `${inputId}-description`;
  const hasDescription = Boolean(error || helperText);

  return (
    <div
      className={cn(
        "flex w-full flex-col items-start justify-center gap-1.5",
        wrapperClassName,
        className,
      )}
    >
      {label && (
        <label
          htmlFor={inputId}
          className="flex items-center justify-start gap-1.5 text-sm font-medium text-text-primary"
        >
          <span>{label}</span>
          {required && (
            <Asterisk aria-hidden="true" className="size-3 text-danger" />
          )}
        </label>
      )}

      <div className="relative w-full">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3 top-1/2 flex -translate-y-1/2 items-center text-text-muted">
            {leftIcon}
          </span>
        )}

        <textarea
          id={inputId}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={hasDescription ? descriptionId : undefined}
          className={cn(
            "h-10 w-full rounded-md border bg-surface px-3 text-sm text-text shadow-sm outline-none transition placeholder:text-text-soft min-h-28",
            "focus:border-primary",
            "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-text-soft p-3",
            error &&
              "border-danger focus:border-danger focus:ring-danger-subtle",
            leftIcon && "pl-10",
            rightIcon && "pr-10",
            inputClassName,
          )}
          {...props}
        />

        {rightIcon && (
          <span className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center text-text-muted">
            {rightIcon}
          </span>
        )}
      </div>

      {hasDescription && (
        <p
          id={descriptionId}
          className={cn("text-xs text-text-muted", error && "text-danger")}
        >
          {error ?? helperText}
        </p>
      )}
    </div>
  );
};

export default UiTextArea;
