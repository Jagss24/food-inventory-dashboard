import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  MenuItemsProps,
} from "@headlessui/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/clsx";

interface PopupMenuItem {
  label: string;
}

interface UIPopupMenuProps<T extends PopupMenuItem> {
  ariaLabel: string;
  trigger: ReactNode;
  items: T[];
  heading?: string;
  description?: string;
  className?: string;
  buttonClassName?: string;
  anchor?: MenuItemsProps["anchor"];
  renderPoupMenuItem?: (item: T) => ReactNode;
}

const UIPopupMenu = <T extends PopupMenuItem>({
  ariaLabel,
  trigger,
  items,
  heading,
  description,
  className,
  buttonClassName,
  anchor = "bottom end",
  renderPoupMenuItem,
}: UIPopupMenuProps<T>) => (
  <Menu as="div" className="relative">
    <MenuButton
      aria-label={ariaLabel}
      className={cn(
        "flex rounded-full transition-opacity hover:opacity-80 data-open:outline-2 data-open:outline-offset-2 data-open:outline-ring",
        buttonClassName,
      )}
    >
      {trigger}
    </MenuButton>

    <MenuItems
      transition
      anchor={anchor}
      className={cn(
        "z-50 mt-2 w-64 origin-top-right rounded-xl border bg-surface py-1 text-text-primary transition duration-150 ease-out focus:outline-none data-closed:scale-95 data-closed:opacity-0",
        className,
      )}
    >
      {(heading || description) && (
        <div className="border-b px-4 py-3">
          {heading && <p className="text-sm font-semibold">{heading}</p>}
          {description && (
            <p className="mt-0.5 truncate text-xs text-text-muted">
              {description}
            </p>
          )}
        </div>
      )}

      <div className="py-1">
        {items.map((item) => (
          <MenuItem key={item.label}>
            {renderPoupMenuItem ? (
              renderPoupMenuItem(item)
            ) : (
              <button
                type="button"
                className="flex w-full items-center px-4 py-2.5 text-left text-sm transition-colors data-focus:bg-surface-muted"
              >
                {item.label}
              </button>
            )}
          </MenuItem>
        ))}
      </div>
    </MenuItems>
  </Menu>
);

export default UIPopupMenu;
export type { PopupMenuItem, UIPopupMenuProps };
