import Link from "next/link";
import {
  BookOpen,
  CalendarCheck,
  ChevronRight,
  LogOut,
  MessageSquare,
  Wallet,
} from "lucide-react";
import { Avatar } from "@/components/avatar";

const menu = [
  { href: "/attendance", label: "Attendance", icon: CalendarCheck },
  { href: "/payslip", label: "Payslip", icon: Wallet },
  { href: "/chat", label: "HR Chat", icon: MessageSquare },
  { href: "/regulations", label: "Company Regulations", icon: BookOpen },
];

export default function MorePage() {
  return (
    <div className="flex flex-1 flex-col px-5 pb-6 pt-6">
      <h1 className="text-[22px] font-bold">More</h1>

      <div className="mt-5 flex items-center gap-3 rounded-2xl border border-line bg-white p-4">
        <Avatar name="Budi Santoso" className="h-14 w-14 text-base" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">Budi Santoso</p>
          <p className="text-xs text-muted">Product Designer · Jakarta</p>
        </div>
      </div>

      <ul className="mt-5 space-y-2">
        {menu.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3.5 transition-colors hover:bg-brand-softer"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand">
                <Icon className="h-5 w-5" />
              </span>
              <span className="flex-1 text-sm font-medium">{label}</span>
              <ChevronRight className="h-4 w-4 text-muted" />
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href="/"
        className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-white p-3.5 text-danger transition-colors hover:bg-danger-soft"
      >
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-danger-soft">
          <LogOut className="h-5 w-5" />
        </span>
        <span className="flex-1 text-sm font-medium">Log out</span>
        <ChevronRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
