import { CalendarDays, Clock } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { LeaveForm } from "./leave-form";

export default function LeavePage() {
  return (
    <>
      <PageHeader title="Request Leave" backHref={null} />
      <div className="flex-1 animate-fade-up px-5 pb-8">
        <div className="relative mx-auto grid h-24 w-24 animate-scale-in place-items-center rounded-full bg-brand-soft text-brand">
          <CalendarDays className="h-11 w-11" />
          <span className="absolute -bottom-1 -right-1 grid h-9 w-9 place-items-center rounded-full bg-white text-brand shadow-sm ring-1 ring-brand-soft">
            <Clock className="h-5 w-5" />
          </span>
        </div>
        <h2 className="mt-5 text-center text-lg font-bold">Apply for Leave</h2>
        <p className="mx-auto mt-1 max-w-[260px] text-center text-sm text-muted">
          Choose your leave type and fill the required information
        </p>
        <LeaveForm />
      </div>
    </>
  );
}
