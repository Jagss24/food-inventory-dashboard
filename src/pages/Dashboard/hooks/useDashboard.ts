import { useMemo } from "react";

import { useGetAllFoodItems } from "@/api/foodItems/foodItems.queries";

const RECENT_DAYS = 14;
const DEFAULT_LOW_STOCK_THRESHOLD = 10;
const DASHBOARD_ITEM_LIMIT = 5;

const useDashboard = () => {
  const query = useGetAllFoodItems({ page: "1", per_page: "1000" });

  const summary = useMemo(() => {
    const items = query.data?.data ?? [];
    const recentCutoff = new Date();
    recentCutoff.setDate(recentCutoff.getDate() - RECENT_DAYS);

    const sortedItems = [...items].sort((first, second) => {
      const firstCreatedAt = Date.parse(first.createdAt);
      const secondCreatedAt = Date.parse(second.createdAt);

      return (secondCreatedAt || 0) - (firstCreatedAt || 0);
    });
    const recentlyAddedItems = sortedItems.filter((item) => {
      const createdAt = Date.parse(item.createdAt);

      return !Number.isNaN(createdAt) && createdAt >= recentCutoff.getTime();
    });
    const lowStockItems = items
      .filter(
        (item) =>
          item.stockQuantity <=
          (item.lowStockThreshold ?? DEFAULT_LOW_STOCK_THRESHOLD),
      )
      .sort((first, second) => first.stockQuantity - second.stockQuantity);

    return {
      categoryCount: new Set(items.map((item) => item.category)).size,
      lowStockCount: lowStockItems.length,
      lowStockItems: lowStockItems.slice(0, DASHBOARD_ITEM_LIMIT),
      recentItems: sortedItems.slice(0, DASHBOARD_ITEM_LIMIT),
      recentlyAddedCount: recentlyAddedItems.length,
      totalItems: query.data?.items ?? items.length,
    };
  }, [query.data]);

  return { ...query, ...summary };
};

export default useDashboard;
