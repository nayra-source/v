import type { LucideIcon } from "lucide-react";

interface FeatureItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureItem({
  icon: Icon,
  title,
  description,
}: FeatureItemProps) {
  return (
    <div className="flex flex-col items-start rounded-2xl border border-border bg-surface/60 p-5">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-400/10 text-brand-400">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </div>
      <h3 className="mt-3.5 font-display text-sm font-semibold text-text">
        {title}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-muted">{description}</p>
    </div>
  );
}
