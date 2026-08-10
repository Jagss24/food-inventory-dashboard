import { Boxes, Clock3, TriangleAlert } from "lucide-react";

import StatCard from "./StatCard";

interface DashboardStatsProps {
  categoryCount: number;
  lowStockCount: number;
  recentlyAddedCount: number;
  totalItems: number;
}

const DashboardStats = ({
  categoryCount,
  lowStockCount,
  recentlyAddedCount,
  totalItems,
}: DashboardStatsProps) => (
  <div className="grid gap-4 md:grid-cols-3" aria-label="Inventory summary">
    <StatCard
      description={`Across ${categoryCount} ${categoryCount === 1 ? "category" : "categories"}`}
      icon={Boxes}
      iconClassName="bg-success-subtle text-success"
      label="Total Items"
      value={totalItems}
    />
    <StatCard
      description="Added in the last 14 days"
      icon={Clock3}
      iconClassName="bg-primary-subtle text-primary"
      label="Recently Added"
      value={recentlyAddedCount}
    />
    <StatCard
      description="At or below threshold"
      icon={TriangleAlert}
      iconClassName="bg-warning-subtle text-warning"
      label="Low Stock"
      value={lowStockCount}
    />
  </div>
);

export default DashboardStats;
