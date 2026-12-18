import { CalendarDays, Check } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SectionHeader } from "@/components/section-header";
import { AttendanceCheck } from "./attendance-check";

const history = [
  { date: "Mon, Dec 16, 2026", time: "08:00 - 17:00" },
  { date: "Thu, Dec 12, 2026", time: "08:05 - 17:02" },
];

export default function AttendancePage() {
  return (
    <>
      <PageHeader
        title="Attendance"
        right={
          <button
            type="button"
            aria-label="Pilih tanggal"
            className="text-ink transition hover:text-brand active:scale-90"
          >
            <CalendarDays className="h-5 w-5" />
          </button>
        }
      />

      <div className="flex-1 animate-fade-up space-y-5 px-5 pb-6">
        <AttendanceCheck />

        <div>
          <SectionHeader
            title="Attendance History"
            action={
              <span className="text-xs font-medium text-brand">See All</span>
            }
          />
          <ul className="space-y-3">
            {history.map((entry) => (
              <li
                key={entry.date}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-success-soft text-success">
                  <Check className="h-5 w-5" strokeWidth={3} />
                </span>
                <div>
                  <p className="text-sm font-semibold">{entry.date}</p>
                  <p className="text-xs text-muted">{entry.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
