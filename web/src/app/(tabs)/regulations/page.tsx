import { Scale, Search } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { regulations } from "@/lib/regulations";
import { RegulationFilter } from "./regulation-filter";

export default function RegulationsPage() {
  return (
    <>
      <PageHeader
        title="Company Regulations"
        right={
          <button
            type="button"
            aria-label="Cari peraturan"
            className="text-ink transition hover:text-brand active:scale-90"
          >
            <Search className="h-5 w-5" />
          </button>
        }
      />

      <div className="flex-1 animate-fade-up px-5 pb-6">
        <div className="relative animate-scale-in overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#3b2f72_0%,#6a58d6_60%,#8b7ae8_100%)] p-6 text-white">
          <span
            aria-hidden
            className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-white/10"
          />
          <span
            aria-hidden
            className="absolute -bottom-10 -left-4 h-28 w-28 rounded-full bg-white/10"
          />
          <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25">
            <Scale className="h-8 w-8" />
          </span>
        </div>

        <h2 className="mt-4 text-lg font-bold">Company Regulations</h2>
        <p className="mt-1 text-sm text-muted">
          Stay informed about company policies and regulations.
        </p>

        <RegulationFilter regulations={regulations} />
      </div>
    </>
  );
}
