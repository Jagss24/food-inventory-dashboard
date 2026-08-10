import { ArrowRight, PackageOpen } from "lucide-react";
import { Link } from "react-router";

import type { IFoodItemsResponseSchema } from "@/api/foodItems/foodItems-api.type";
import { ROUTE_PAGES } from "@/constants/pages";

import DashboardPanel from "./DashboardPanel";

interface RecentItemsCardProps {
  items: IFoodItemsResponseSchema[];
}

const priceFormatter = new Intl.NumberFormat("en-IN", {
  currency: "INR",
  maximumFractionDigits: 2,
  style: "currency",
});

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

const formatDate = (date: string) => {
  const timestamp = Date.parse(date);

  return Number.isNaN(timestamp)
    ? "Date unavailable"
    : dateFormatter.format(timestamp);
};

const RecentItemsCard = ({ items }: RecentItemsCardProps) => (
  <DashboardPanel
    action={
      <Link
        className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        to={ROUTE_PAGES.foodItems.root}
      >
        View all
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    }
    subtitle="The newest additions to your inventory"
    title="Recently Added Items"
  >
    {items.length === 0 ? (
      <div className="flex min-h-72 flex-col items-center justify-center px-6 py-10 text-center">
        <span className="rounded-full bg-surface-muted p-4 text-text-muted">
          <PackageOpen aria-hidden="true" className="size-6" />
        </span>
        <h3 className="mt-4 text-base font-semibold text-text-primary">
          No food items yet
        </h3>
        <p className="mt-1 max-w-md text-sm text-text-secondary">
          Your newest inventory items will appear here once they are added.
        </p>
      </div>
    ) : (
      <ul className="divide-y divide-border" aria-label="Recently added items">
        {items.map((item) => (
          <li
            className="flex min-w-0 items-center gap-3 px-4 py-4 sm:gap-4 sm:px-5"
            key={item.id}
          >
            <img
              alt={item.name + " image"}
              className="size-12 shrink-0 rounded-lg border border-border object-contain"
              src={item.imageUrl + "?w=48&q=90"}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-text-primary sm:text-base">
                {item.name}
              </p>
              <p className="mt-0.5 truncate text-xs text-text-muted sm:text-sm">
                {item.category} · {item.stockQuantity} in stock
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-sm font-semibold tabular-nums text-text-primary">
                {priceFormatter.format(item.price)}
              </p>
              <time
                className="mt-0.5 hidden text-xs text-text-muted sm:block"
                dateTime={item.createdAt}
              >
                {formatDate(item.createdAt)}
              </time>
            </div>
          </li>
        ))}
      </ul>
    )}
  </DashboardPanel>
);

export default RecentItemsCard;
