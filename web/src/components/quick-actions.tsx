"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CalendarCheck,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  MessageSquare,
  UserRound,
  Wallet,
} from "lucide-react";

const actions = [
  { href: "/leave", label: "Request Leave", icon: ClipboardList },
  { href: "/payslip", label: "Payslip", icon: Wallet },
  { href: "/chat", label: "HR Chat", icon: MessageSquare },
  { href: "/regulations", label: "Regulations", icon: BookOpen },
  { href: "/attendance", label: "Attendance", icon: CalendarCheck },
  { href: "/profile", label: "Profile", icon: UserRound },
];

const VISIBLE_COUNT = 4;

export function QuickActions() {
  const [expanded, setExpanded] = useState(false);
  const hasMore = actions.length > VISIBLE_COUNT;
  const visible = expanded ? actions : actions.slice(0, VISIBLE_COUNT);

  return (
    <div className="mt-5">
      <div className="grid grid-cols-4 gap-2">
        {visible.map(({ href, label, icon: Icon }, index) => (
          <Link
            key={href}
            href={href}
            style={{ animationDelay: `${index * 40}ms` }}
            className="group flex animate-scale-in flex-col items-center gap-2 text-center"
          >
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-soft text-brand transition-all duration-200 group-hover:bg-brand group-hover:text-white group-active:scale-90">
              <Icon className="h-6 w-6" />
            </span>
            <span className="text-[11px] leading-tight text-ink">{label}</span>
          </Link>
        ))}
      </div>

      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="mt-3 flex w-full items-center justify-center gap-1 rounded-xl border border-line bg-white py-2 text-xs font-medium text-brand transition-all duration-200 hover:bg-brand-soft active:scale-[0.98]"
        >
          {expanded ? "Show less" : `See all features (${actions.length})`}
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </button>
      )}
    </div>
  );
}
