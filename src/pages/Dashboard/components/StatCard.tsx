import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  description: string;
  icon: LucideIcon;
  iconClassName: string;
  label: string;
  value: number;
}

const StatCard = ({
  description,
  icon: Icon,
  iconClassName,
  label,
  value,
}: StatCardProps) => (
  <article className="relative min-h-36 rounded-xl border border-border bg-surface p-5 shadow-sm">
    <div className={`absolute right-5 top-5 rounded-xl p-3 ${iconClassName}`}>
      <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
    </div>
    <p className="pr-14 text-sm font-medium text-text-secondary">{label}</p>
    <p className="mt-4 text-2xl font-semibold tabular-nums text-text-primary">
      {value}
    </p>
    <p className="mt-3 text-sm text-text-muted">{description}</p>
  </article>
);

export default StatCard;
