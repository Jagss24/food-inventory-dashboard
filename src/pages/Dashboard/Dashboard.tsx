import DashboardError from "./components/DashboardError";
import DashboardSkeleton from "./components/DashboardSkeleton";
import DashboardStats from "./components/DashboardStats";
import LowStockItemsCard from "./components/LowStockItemsCard";
import RecentItemsCard from "./components/RecentItemsCard";
import useDashboard from "./hooks/useDashboard";

const Dashboard = () => {
  const {
    categoryCount,
    isError,
    isFetching,
    isPending,
    lowStockCount,
    lowStockItems,
    recentItems,
    recentlyAddedCount,
    refetch,
    totalItems,
  } = useDashboard();

  return (
    <section
      className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8"
      aria-labelledby="dashboard-title"
    >
      <header className="mb-6 sm:mb-8">
        <h1
          id="dashboard-title"
          className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl"
        >
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-text-secondary sm:text-base">
          Monitor your food inventory and stock levels.
        </p>
      </header>

      {isPending ? (
        <DashboardSkeleton />
      ) : isError ? (
        <DashboardError
          isRetrying={isFetching}
          onRetry={() => void refetch()}
        />
      ) : (
        <div className="space-y-6">
          <DashboardStats
            categoryCount={categoryCount}
            lowStockCount={lowStockCount}
            recentlyAddedCount={recentlyAddedCount}
            totalItems={totalItems}
          />

          <div className="grid items-start gap-6 xl:grid-cols-5">
            <div className="min-w-0 xl:col-span-3">
              <RecentItemsCard items={recentItems} />
            </div>
            <div className="min-w-0 xl:col-span-2">
              <LowStockItemsCard items={lowStockItems} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Dashboard;
