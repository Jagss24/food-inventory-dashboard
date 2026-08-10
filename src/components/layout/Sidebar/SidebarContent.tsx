import { navigationItems } from "@/components/navigation";
import { cn } from "@/lib/clsx";
import { Soup, X } from "lucide-react";
import { NavLink } from "react-router-dom";

interface SidebarContentProps {
  onNavigate?: () => void;
  showCloseButton?: boolean;
}

const SidebarContent = ({
  onNavigate,
  showCloseButton,
}: SidebarContentProps) => (
  <div className="flex h-full flex-col bg-surface">
    <div className="flex items-center border-b px-6 h-16">
      <NavLink
        to="/"
        onClick={onNavigate}
        className="flex min-w-0 items-center gap-4 rounded-md"
        aria-label="Fresh Pantry dashboard"
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
          <Soup aria-hidden="true" className="size-4" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-base font-semibold tracking-tight text-text-primary">
            Fresh Pantry
          </span>
          <span className="block truncate text-xs text-text-muted">
            Inventory Manager
          </span>
        </span>
      </NavLink>

      {showCloseButton && (
        <button
          type="button"
          onClick={onNavigate}
          className="ml-auto grid size-10 shrink-0 place-items-center rounded-xl text-text-secondary transition-colors hover:bg-surface-muted hover:text-text-primary"
          aria-label="Close navigation menu"
        >
          <X aria-hidden="true" size={21} />
        </button>
      )}
    </div>

    <nav className="flex-1 px-3" aria-label="Main navigation">
      <ul className="space-y-1 my-2">
        {navigationItems.map(({ label, path, icon: Icon }) => (
          <li key={path}>
            <NavLink
              to={path}
              end
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  "flex py-2 items-center gap-4 rounded-lg px-3 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-muted hover:text-text-primary",
                  isActive &&
                    "bg-primary-subtle text-primary hover:bg-primary-subtle hover:text-primary",
                )
              }
            >
              <Icon aria-hidden="true" className="size-4" />
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>

    <div className="border-t p-3.5">
      <div className="flex items-center gap-3 rounded-2xl bg-surface-muted p-3.5">
        <span
          className="grid size-8 shrink-0 place-items-center rounded-full bg-success-subtle text-base font-semibold text-success"
          aria-hidden="true"
        >
          JS
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-text-primary">
            Jagannath Samantra
          </p>
          <p className="truncate text-xs text-text-muted">Inventory Manager</p>
        </div>
      </div>
    </div>
  </div>
);

export default SidebarContent;
