"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, FileText, Home, UserRound } from "lucide-react";

const items = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/attendance", label: "Attendance", icon: CalendarCheck },
  { href: "/leave", label: "Request", icon: FileText },
  { href: "/profile", label: "Profile", icon: UserRound },
];

export function BottomNav() {
  const pathname = usePathname();
  const activeIndex = Math.max(
    0,
    items.findIndex(
      ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
    ),
  );

  return (
    <nav className="sticky bottom-3 z-20 mx-3 mb-3 mt-2 rounded-2xl border border-line/80 bg-white/90 px-2 py-2 shadow-[0_18px_40px_-18px_rgba(72,56,172,0.55)] backdrop-blur-md">
      <ul className="relative grid grid-cols-4">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-1/4 px-1 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        >
          <span className="block h-full w-full rounded-2xl bg-brand-soft" />
        </span>

        {items.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href} className="relative z-10">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center gap-1 rounded-xl py-1 text-[11px] font-medium transition-all duration-200 active:scale-90 ${
                  active ? "text-brand" : "text-muted hover:text-ink"
                }`}
              >
                <span
                  key={active ? pathname : undefined}
                  className={`grid place-items-center ${
                    active ? "animate-nav-pop" : ""
                  }`}
                >
                  <Icon
                    className="h-5 w-5 transition-transform duration-200"
                    strokeWidth={active ? 2.4 : 2}
                  />
                </span>
                <span
                  className={`transition-all duration-300 ${
                    active ? "font-semibold" : ""
                  }`}
                >
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
