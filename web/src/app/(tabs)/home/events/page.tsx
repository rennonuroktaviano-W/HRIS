import { CalendarDays, Megaphone } from "lucide-react";
import { companyEvents, type CompanyEvent } from "@/lib/events";

function EventCard({ item }: { item: CompanyEvent }) {
  const isEvent = item.category === "Event";
  const Icon = isEvent ? CalendarDays : Megaphone;

  return (
    <li className="rounded-2xl border border-line bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
      <div className="flex items-start gap-3">
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
            isEvent ? "bg-brand-soft text-brand" : "bg-warning-soft text-warning"
          }`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{item.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {item.description}
          </p>
          <div className="mt-2 flex items-center gap-2 text-[11px] text-muted">
            <CalendarDays className="h-3.5 w-3.5" />
            {item.date}
            <span
              className={`ml-auto rounded-full px-2 py-0.5 font-medium ${
                isEvent
                  ? "bg-brand-soft text-brand"
                  : "bg-warning-soft text-warning"
              }`}
            >
              {item.category}
            </span>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function EventsPage() {
  const upcoming = companyEvents.filter((item) => item.status === "upcoming");
  const past = companyEvents.filter((item) => item.status === "past");

  return (
    <div className="flex flex-1 animate-fade-up flex-col px-5 pb-6 pt-6">
      <h1 className="text-[22px] font-bold">Events &amp; Announcements</h1>
      <p className="mt-1 text-sm text-muted">
        Semua pengumuman dan agenda terbaru dari perusahaan.
      </p>

      <section className="mt-5">
        <h2 className="mb-3 text-[15px] font-semibold">Upcoming</h2>
        <ul className="space-y-3">
          {upcoming.map((item) => (
            <EventCard key={item.title} item={item} />
          ))}
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="mb-3 text-[15px] font-semibold">Past</h2>
        <ul className="space-y-3">
          {past.map((item) => (
            <EventCard key={item.title} item={item} />
          ))}
        </ul>
      </section>
    </div>
  );
}
