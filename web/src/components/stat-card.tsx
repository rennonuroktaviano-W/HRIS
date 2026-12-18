import type { LucideIcon } from "lucide-react";

type Tone = "success" | "warning" | "danger";

const toneStyles: Record<Tone, string> = {
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
};

export function StatCard({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  tone: Tone;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${toneStyles[tone]}`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] text-muted">{label}</p>
        <p className="truncate text-sm font-semibold">{value}</p>
      </div>
    </div>
  );
}
