import { CalendarDays, Check, Map, MapPin } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SectionHeader } from "@/components/section-header";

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
        <div className="rounded-2xl bg-[linear-gradient(135deg,#6a58d6,#4c3bb4)] p-4 text-white shadow-[0_14px_28px_-14px_rgba(72,56,172,0.8)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs text-white/70">Today</p>
              <p className="text-sm font-medium">Tue, Dec 17, 2026</p>
            </div>
            <span className="rounded-full bg-success px-3 py-1 text-[11px] font-semibold">
              Present
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white px-5 py-7 text-center">
          <span className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-success text-white shadow-[0_12px_26px_-10px_rgba(34,197,94,0.7)]">
            <Check className="h-12 w-12" strokeWidth={3} />
          </span>
          <h2 className="mt-5 text-xl font-bold">You are present!</h2>
          <p className="mt-1 text-sm text-muted">
            Checked in at <span className="font-semibold text-ink">08:00 AM</span>
          </p>
          <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-muted">
            <MapPin className="h-4 w-4 shrink-0 text-brand" />
            Jl. Merdeka No.123, Jakarta Pusat
          </p>
          <button
            type="button"
            className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-brand/25 bg-brand-soft text-sm font-semibold text-brand transition-all duration-200 hover:bg-brand hover:text-white active:scale-[0.98]"
          >
            <Map className="h-4 w-4" />
            View Location
          </button>
        </div>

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
