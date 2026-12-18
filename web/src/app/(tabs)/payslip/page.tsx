import { Download, FileText } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SectionHeader } from "@/components/section-header";

const salaryRows = [
  { label: "Basic Salary", value: "Rp 8.000.000" },
  { label: "Allowance", value: "Rp 1.500.000" },
  { label: "Deduction", value: "Rp 500.000" },
];

const payHistory = [
  { month: "November 2026", amount: "Rp 9.000.000" },
  { month: "October 2026", amount: "Rp 9.000.000" },
];

export default function PayslipPage() {
  return (
    <>
      <PageHeader
        title="Payslip"
        right={
          <button
            type="button"
            aria-label="Unduh slip gaji"
            className="text-brand transition-opacity hover:opacity-70"
          >
            <Download className="h-5 w-5" />
          </button>
        }
      />

      <div className="flex-1 animate-fade-up px-5 pb-6">
        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">December 2026</p>
              <p className="text-xs text-muted">Salary Statement</p>
            </div>
            <button
              type="button"
              aria-label="Unduh slip Desember 2026"
              className="grid h-9 w-9 place-items-center rounded-xl bg-brand-soft text-brand transition-all duration-200 hover:bg-brand hover:text-white active:scale-90"
            >
              <Download className="h-4 w-4" />
            </button>
          </div>

          <dl className="mt-4 space-y-3 text-sm">
            {salaryRows.map((row) => (
              <div key={row.label} className="flex items-center justify-between">
                <dt className="text-muted">{row.label}</dt>
                <dd className="font-medium">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 flex items-center justify-between rounded-xl bg-brand-soft px-4 py-3">
            <span className="text-sm font-semibold text-brand-strong">
              Net Salary
            </span>
            <span className="text-sm font-bold text-brand-strong">
              Rp 9.000.000
            </span>
          </div>
        </div>

        <div className="mt-6">
          <SectionHeader
            title="Pay History"
            action={
              <span className="text-xs font-medium text-brand">See All</span>
            }
          />
          <ul className="space-y-3">
            {payHistory.map((item) => (
              <li
                key={item.month}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                  <FileText className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{item.month}</p>
                  <p className="text-xs text-muted">{item.amount}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Unduh slip ${item.month}`}
                  className="text-brand transition active:scale-90"
                >
                  <Download className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
