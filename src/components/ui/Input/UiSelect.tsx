import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";
import { cn } from "@/lib/clsx";
import { Asterisk, Check, ChevronsUpDown } from "lucide-react";
import {
  FocusEventHandler,
  ReactNode,
  Ref,
  useId,
  useMemo,
  useState,
} from "react";

type UiSelectValue = string | number;

type UiSelectOption<TValue extends UiSelectValue> = {
  label: string;
  value: TValue;
  disabled?: boolean;
};

type UiSelectProps<TValue extends UiSelectValue> = {
  id?: string;
  name?: string;
  ref?: Ref<HTMLInputElement>;
  value?: TValue | null;
  onChange: (value: TValue) => void;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  options: readonly UiSelectOption<TValue>[];
  label?: string;
  placeholder?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  searchable?: boolean;
  leftIcon?: ReactNode;
  emptyMessage?: string;
  className?: string;
  inputClassName?: string;
  wrapperClassName?: string;
};

const UiSelect = <TValue extends UiSelectValue>({
  id,
  name,
  ref,
  value,
  onChange,
  onBlur,
  options,
  label,
  placeholder = "Select an option",
  helperText,
  error,
  required = false,
  disabled = false,
  searchable = true,
  leftIcon,
  emptyMessage = "No options found.",
  className,
  inputClassName,
  wrapperClassName,
}: UiSelectProps<TValue>) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = `${inputId}-description`;
  const [query, setQuery] = useState("");
  const hasDescription = Boolean(error || helperText);
  const selectedValue = value === "" || value == null ? null : value;

  const filteredOptions = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery) return options;

    return options.filter((option) =>
      option.label.toLocaleLowerCase().includes(normalizedQuery),
    );
  }, [options, query]);

  const getDisplayValue = (selected: TValue | null) => {
    if (selected == null) return "";
    return options.find((option) => option.value === selected)?.label ?? "";
  };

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
            <>
              <Asterisk aria-hidden="true" className="size-3 text-danger" />
              <span className="sr-only">required</span>
            </>
          )}
        </label>
      )}

      <Combobox
        value={selectedValue}
        onChange={(nextValue) => {
          if (nextValue != null) onChange(nextValue);
        }}
        onClose={() => setQuery("")}
        disabled={disabled}
        invalid={Boolean(error)}
        name={name}
        immediate={searchable}
      >
        <div className="relative w-full">
          {leftIcon && (
            <span className="pointer-events-none absolute top-1/2 left-3 z-10 flex -translate-y-1/2 items-center text-text-muted">
              {leftIcon}
            </span>
          )}

          <ComboboxInput
            ref={ref}
            id={inputId}
            displayValue={getDisplayValue}
            onChange={(event) => setQuery(event.target.value)}
            onBlur={onBlur}
            placeholder={placeholder}
            readOnly={!searchable}
            required={required}
            aria-describedby={hasDescription ? descriptionId : undefined}
            className={cn(
              "h-10 w-full rounded-md border bg-surface px-3 pr-10 text-sm text-text-primary shadow-sm outline-none transition placeholder:text-text-muted",
              "hover:border-border-strong focus:border-primary focus:ring-2 focus:ring-ring/20",
              "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-text-muted",
              error &&
                "border-danger focus:border-danger focus:ring-danger-subtle",
              leftIcon && "pl-10",
              inputClassName,
            )}
          />

          <ComboboxButton
            className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-md text-text-muted transition-colors hover:text-text-primary disabled:cursor-not-allowed disabled:text-text-muted"
            aria-label="Toggle options"
          >
            <ChevronsUpDown className="size-4" aria-hidden="true" />
          </ComboboxButton>
        </div>

        <ComboboxOptions
          anchor="bottom start"
          transition
          className="z-50 mt-1 max-h-60 w-(--input-width) overflow-auto rounded-lg border border-border bg-surface p-1 shadow-lg outline-none transition duration-100 ease-out empty:invisible data-closed:scale-95 data-closed:opacity-0"
        >
          {filteredOptions.length === 0 ? (
            <div className="px-3 py-2.5 text-sm text-text-muted">
              {emptyMessage}
            </div>
          ) : (
            filteredOptions.map((option) => (
              <ComboboxOption
                key={String(option.value)}
                value={option.value}
                disabled={option.disabled}
                className="group flex cursor-default items-center gap-2 rounded-md px-3 py-2 text-sm text-text-primary outline-none select-none data-disabled:cursor-not-allowed data-disabled:text-text-muted data-disabled:opacity-60 data-focus:bg-primary-subtle data-focus:text-primary"
              >
                <span className="min-w-0 flex-1 truncate">{option.label}</span>
                <Check
                  className="invisible size-4 shrink-0 text-primary group-data-selected:visible"
                  aria-hidden="true"
                />
              </ComboboxOption>
            ))
          )}
        </ComboboxOptions>
      </Combobox>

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

UiSelect.displayName = "UiSelect";

export type { UiSelectOption, UiSelectProps, UiSelectValue };
export default UiSelect;
