import Link from "next/link";
import {
  Bell,
  CalendarClock,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Timer,
  UserCheck,
  UserX,
} from "lucide-react";
import { QuickActions } from "@/components/quick-actions";
import { SectionHeader } from "@/components/section-header";
import { StatCard } from "@/components/stat-card";
import { companyEvents } from "@/lib/events";

export default function HomePage() {
  const nextEvent =
    companyEvents.find((item) => item.status === "upcoming") ?? companyEvents[0];

  return (
    <div className="flex flex-1 animate-fade-up flex-col px-5 pb-6 pt-6">
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted">Good Morning,</p>
          <h1 className="text-[22px] font-bold leading-tight">
            Budi Santoso 👋
          </h1>
        </div>
        <button
          type="button"
          aria-label="Notifikasi"
          className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-white transition active:scale-90"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-danger ring-2 ring-white" />
        </button>
      </header>

      <QuickActions />

      <div className="mt-6">
        <SectionHeader
          title="Upcoming Events"
          action={
            <Link
              href="/home/events"
              className="flex items-center gap-0.5 text-xs font-medium text-brand transition-opacity hover:opacity-70"
            >
              See All <ChevronRight className="h-3 w-3" />
            </Link>
          }
        />
        <Link
          href="/home/events"
          className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4 transition-all duration-200 hover:bg-brand-softer active:scale-[0.99]"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
            <CalendarDays className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{nextEvent.title}</p>
            <p className="text-xs text-muted">{nextEvent.date}</p>
          </div>
          <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-muted" />
        </Link>
      </div>

      <div className="mt-6">
        <SectionHeader
          title="Quick Stats"
          action={
            <span className="flex items-center gap-1 rounded-lg border border-line bg-white px-2.5 py-1 text-[11px] font-medium text-muted">
              This Month <ChevronDown className="h-3 w-3" />
            </span>
          }
        />
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            icon={UserCheck}
            label="Present"
            value="18 / 22"
            tone="success"
          />
          <StatCard
            icon={CalendarClock}
            label="Leave"
            value="2 Days"
            tone="warning"
          />
          <StatCard icon={Timer} label="Late" value="1 Time" tone="warning" />
          <StatCard icon={UserX} label="Absent" value="0 Day" tone="danger" />
        </div>
      </div>
    </div>
  );
}
