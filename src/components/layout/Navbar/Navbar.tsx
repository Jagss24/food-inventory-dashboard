import { Bell, ChevronRight, Menu, Soup } from "lucide-react";
import { useLocation } from "react-router-dom";
import { navigationItems } from "@/components/navigation";
import UserMenu from "./UserMenu";
import UiButton from "@/components/ui/Button/UiButton";

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
  const { pathname } = useLocation();
  const pageTitle =
    navigationItems.find(({ path }) => path === pathname)?.label ??
    "Fresh Pantry";

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center border-b bg-surface px-4 sm:px-6 lg:px-8">
      <UiButton
        type="button"
        onClick={onMenuClick}
        className="grid relative lg:hidden size-10 place-items-center border-0"
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
      >
        <Menu aria-hidden="true" size={21} />
      </UiButton>

      <div className="flex items-center gap-1 truncate text-base font-semibold text-text-primary sm:text-lg">
        <p className="hidden md:flex gap-1 items-center-">
          <span className="grid size-6 place-items-center rounded-lg text-primary">
            <Soup aria-hidden="true" className="size-4" />
          </span>
          <span className="grid size-6 place-items-center rounded-lg text-text-muted">
            <ChevronRight aria-hidden="true" className="size-3" />
          </span>
        </p>
        <span>{pageTitle}</span>
      </div>

      <div className="ml-auto flex items-center gap-2 sm:gap-4">
        <UiButton
          type="button"
          className="relative grid size-10 place-items-center border-0"
          aria-label="Notifications, 1 unread"
          variant="default"
        >
          <Bell aria-hidden="true" size={20} />
          <span
            className="absolute right-2 top-2 size-2 rounded-full bg-danger"
            aria-hidden="true"
          />
        </UiButton>

        <UserMenu />
      </div>
    </header>
  );
};

export default Navbar;
