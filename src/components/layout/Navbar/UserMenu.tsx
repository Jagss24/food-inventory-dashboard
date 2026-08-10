import UIPopupMenu from "@/components/ui/PopupMenu/UIPopupMenu";
import { cn } from "@/lib/clsx";
import { LogOut, Settings, User } from "lucide-react";

const menuItems = [
  { label: "Profile", icon: User },
  { label: "Settings", icon: Settings },
  { label: "Sign out", icon: LogOut, separated: true },
];

const UserMenu = () => (
  <UIPopupMenu
    ariaLabel="Open user menu for Jagannath Samantra"
    heading="Jagannath Samantra"
    description="jagannath@freshpantry.io"
    items={menuItems}
    trigger={
      <span
        className="grid size-10 place-items-center rounded-full bg-success-subtle text-sm font-semibold text-success sm:size-11"
        aria-hidden="true"
      >
        JS
      </span>
    }
    renderPoupMenuItem={(item) => {
      const Icon = item.icon;
      return (
        <button
          type="button"
          className={cn(
            "flex w-full items-center px-4 py-2.5 text-left text-sm transition-colors data-focus:bg-surface-muted",
            item.separated && "mt-1 border-t pt-3",
          )}
        >
          <Icon aria-hidden="true" className="size-4 mr-3 text-text-muted" />
          {item.label}
        </button>
      );
    }}
  />
);

export default UserMenu;
