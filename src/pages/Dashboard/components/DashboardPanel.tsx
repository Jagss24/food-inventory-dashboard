import type { ReactNode } from "react";

interface DashboardPanelProps {
  action?: ReactNode;
  children: ReactNode;
  subtitle: string;
  title: string;
}

const DashboardPanel = ({
  action,
  children,
  subtitle,
  title,
}: DashboardPanelProps) => (
  <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
    <header className="flex min-h-24 items-center justify-between gap-4 border-b border-border px-4 py-4 sm:px-5">
      <div className="min-w-0">
        <h2 className="text-base font-semibold text-text-primary sm:text-lg">
          {title}
        </h2>
        <p className="mt-0.5 text-sm text-text-secondary">{subtitle}</p>
      </div>
      {action}
    </header>
    {children}
  </section>
);

export default DashboardPanel;
