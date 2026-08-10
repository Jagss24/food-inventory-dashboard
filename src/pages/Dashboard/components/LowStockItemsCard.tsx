import { CircleCheck, CircleX, TriangleAlert } from "lucide-react";

import type { IFoodItemsResponseSchema } from "@/api/foodItems/foodItems-api.type";

import DashboardPanel from "./DashboardPanel";

interface LowStockItemsCardProps {
  items: IFoodItemsResponseSchema[];
}

const LowStockItemsCard = ({ items }: LowStockItemsCardProps) => {
  return (
    <DashboardPanel subtitle="Restock these soon" title="Low Stock Items">
      {items.length === 0 ? (
        <div className="flex min-h-72 flex-col items-center justify-center px-6 py-10 text-center">
          <span className="rounded-full bg-success-subtle p-4 text-success">
            <CircleCheck aria-hidden="true" className="size-6" />
          </span>
          <h3 className="mt-4 text-base font-semibold text-text-primary">
            Inventory levels are healthy
          </h3>
          <p className="mt-1 max-w-sm text-sm text-text-secondary">
            Every item is comfortably above its low-stock threshold.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-border" aria-label="Low stock items">
          {items.map((item) => {
            const isOutOfStock = item.stockQuantity === 0;
            const StatusIcon = isOutOfStock ? CircleX : TriangleAlert;
            const statusLabel = isOutOfStock ? "Out of Stock" : "Low Stock";

            return (
              <li
                className="flex min-w-0 items-center gap-3 px-4 py-4 sm:px-5"
                key={item.id}
              >
                <img
                  alt={item.name + " image"}
                  width={48}
                  height={48}
                  className="size-12 shrink-0 rounded-lg border border-border object-contain"
                  src={item.imageUrl + "?w=48&q=100"}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-text-primary sm:text-base">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-text-muted sm:text-sm">
                    {isOutOfStock
                      ? "No units remaining"
                      : `${item.stockQuantity} units remaining`}
                  </p>
                </div>
                <span
                  aria-label={statusLabel}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                    isOutOfStock
                      ? "bg-danger-subtle text-danger"
                      : "bg-warning-subtle text-warning"
                  }`}
                >
                  <StatusIcon aria-hidden="true" className="size-3.5" />
                  <span className="hidden sm:inline">{statusLabel}</span>
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </DashboardPanel>
  );
};

export default LowStockItemsCard;
