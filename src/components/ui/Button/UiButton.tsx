import { Button } from "@headlessui/react";
import { cn } from "@/lib/clsx";
import { ComponentPropsWithRef, ReactNode } from "react";

type UIButtonVariant = "primary" | "secondary" | "default" | "danger";

type UIButtonProps = Omit<ComponentPropsWithRef<"button">, "type"> & {
  variant?: UIButtonVariant;
  type?: "button" | "submit" | "reset";
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  isLoading?: boolean;
  fullWidth?: boolean;
};

const variantClassNames: Record<UIButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
  secondary: "bg-primary-subtle text-primary hover:bg-primary-foreground",
  default:
    "border-border bg-surface text-text-primary hover:border-border-strong hover:bg-surface-muted",
  danger:
    "border-danger-subtle bg-danger-subtle text-danger hover:border-danger hover:bg-danger hover:text-danger-foreground",
};

const UiButton = ({
  variant = "default",
  type = "button",
  leftIcon,
  rightIcon,
  isLoading = false,
  fullWidth = false,
  disabled,
  className,
  children,
  ...props
}: UIButtonProps) => {
  const isDisabled = disabled || isLoading;

  return (
    <Button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-md border px-4 text-sm font-semibold transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface hover:cursor-pointer",
        "disabled:cursor-not-allowed disabled:border-border disabled:bg-surface-muted disabled:text-text-muted disabled:hover:border-border disabled:hover:bg-surface-muted disabled:hover:text-text-muted",
        "data-active:scale-[0.99]",
        fullWidth && "w-full",
        variantClassNames[variant],
        className,
      )}
      {...props}
    >
      {isLoading && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {!isLoading && leftIcon && (
        <span aria-hidden="true" className="flex shrink-0 items-center">
          {leftIcon}
        </span>
      )}
      <span className="truncate">{children}</span>
      {!isLoading && rightIcon && (
        <span aria-hidden="true" className="flex shrink-0 items-center">
          {rightIcon}
        </span>
      )}
    </Button>
  );
};

UiButton.displayName = "UiButton";

export type { UIButtonProps, UIButtonVariant };
export default UiButton;
