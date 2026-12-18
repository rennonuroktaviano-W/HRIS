import Link from "next/link";
import {
  Bell,
  BookOpen,
  CalendarClock,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  MessageSquare,
  Timer,
  UserCheck,
  UserX,
  Wallet,
} from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { StatCard } from "@/components/stat-card";

const quickActions = [
  { href: "/leave", label: "Request Leave", icon: ClipboardList },
  { href: "/payslip", label: "Payslip", icon: Wallet },
  { href: "/chat", label: "HR Chat", icon: MessageSquare },
  { href: "/regulations", label: "Regulations", icon: BookOpen },
];

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col px-5 pb-6 pt-6">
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
          className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-white"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-danger ring-2 ring-white" />
        </button>
      </header>

      <Link
        href="/attendance"
        className="mt-5 block rounded-2xl bg-[linear-gradient(135deg,#6a58d6,#4c3bb4)] p-4 text-white shadow-[0_14px_28px_-14px_rgba(72,56,172,0.8)]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white">
              <Check className="h-6 w-6 text-success" strokeWidth={3} />
            </span>
            <div>
              <p className="text-xs text-white/70">Today&apos;s Attendance</p>
              <p className="text-lg font-semibold leading-tight">Present</p>
              <p className="text-xs text-white/80">08:00 - 17:00</p>
            </div>
          </div>
          <span className="flex shrink-0 items-center gap-0.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium">
            View Detail <ChevronRight className="h-3 w-3" />
          </span>
        </div>
      </Link>

      <div className="mt-5 grid grid-cols-4 gap-2">
        {quickActions.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group flex flex-col items-center gap-2 text-center"
          >
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
              <Icon className="h-6 w-6" />
            </span>
            <span className="text-[11px] leading-tight text-ink">{label}</span>
          </Link>
        ))}
      </div>

      <div className="mt-6">
        <SectionHeader
          title="Upcoming Events"
          action={
            <span className="flex items-center gap-0.5 text-xs font-medium text-brand">
              See All <ChevronRight className="h-3 w-3" />
            </span>
          }
        />
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
            <CalendarDays className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold">Performance Review</p>
            <p className="text-xs text-muted">Dec 20, 2026</p>
          </div>
        </div>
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
