import type { LucideIcon } from "lucide-react";
import { LayoutDashboard, UtensilsCrossed } from "lucide-react";
import { ROUTE_PAGES, type TRoutePath } from "@/constants/pages";

type NavigationItem = {
  label: string;
  path: TRoutePath;
  icon: LucideIcon;
};

const navigationItems: NavigationItem[] = [
  { label: "Dashboard", path: ROUTE_PAGES.dashboard, icon: LayoutDashboard },
  {
    label: "Food Items",
    path: ROUTE_PAGES.foodItems.root,
    icon: UtensilsCrossed,
  },
];

export { navigationItems };
export type { NavigationItem };
