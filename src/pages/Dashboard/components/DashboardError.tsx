import { CircleAlert, RefreshCw } from "lucide-react";

import UiButton from "@/components/ui/Button/UiButton";

interface DashboardErrorProps {
  isRetrying: boolean;
  onRetry: () => void;
}

const DashboardError = ({ isRetrying, onRetry }: DashboardErrorProps) => (
  <div
    className="flex min-h-96 flex-col items-center justify-center rounded-xl border border-border bg-surface px-6 py-12 text-center shadow-sm"
    role="alert"
  >
    <span className="rounded-full bg-danger-subtle p-4 text-danger">
      <CircleAlert aria-hidden="true" className="size-6" />
    </span>
    <h2 className="mt-4 text-lg font-semibold text-text-primary">
      Unable to load dashboard
    </h2>
    <p className="mt-1 max-w-md text-sm text-text-secondary">
      We couldn&apos;t retrieve your inventory summary. Please try again.
    </p>
    <UiButton
      className="mt-5"
      isLoading={isRetrying}
      onClick={onRetry}
      leftIcon={<RefreshCw aria-hidden="true" className="size-4" />}
      variant="secondary"
    >
      Try Again
    </UiButton>
  </div>
);

export default DashboardError;
