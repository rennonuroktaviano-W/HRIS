"use client";

import { useState } from "react";
import { Download, FileText } from "lucide-react";
import type { Regulation } from "@/lib/regulations";

const filters = ["All", "Law", "Policy", "Others"] as const;
type Filter = (typeof filters)[number];

export function RegulationFilter({
  regulations,
}: {
  regulations: Regulation[];
}) {
  const [filter, setFilter] = useState<Filter>("All");

  const visible =
    filter === "All"
      ? regulations
      : regulations.filter((item) => item.category === filter);

  return (
    <>
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 active:scale-95 ${
              filter === item
                ? "bg-brand text-white"
                : "bg-white text-muted ring-1 ring-line hover:text-ink"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <ul className="mt-4 space-y-3">
        {visible.map((doc) => (
          <li
            key={doc.title}
            className="flex animate-fade-in items-center gap-3 rounded-2xl border border-line bg-white p-3"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
              <FileText className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{doc.title}</p>
              <p className="text-xs text-muted">{doc.date}</p>
            </div>
            <button
              type="button"
              aria-label={`Unduh ${doc.title}`}
              className="text-brand transition active:scale-90"
            >
              <Download className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
