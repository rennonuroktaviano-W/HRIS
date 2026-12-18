"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const leaveTypes = ["Annual Leave", "Sick Leave", "Permission"];

const fieldClass =
  "mt-1 h-12 w-full rounded-xl border border-line bg-white px-4 text-sm outline-none transition-colors focus:border-brand";

export function LeaveForm() {
  const [leaveType, setLeaveType] = useState(leaveTypes[0]);
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      className="mt-6 space-y-4"
    >
      <div>
        <label htmlFor="leave-type" className="text-xs font-medium text-ink">
          Leave Type
        </label>
        <div className="relative">
          <select
            id="leave-type"
            value={leaveType}
            onChange={(event) => setLeaveType(event.target.value)}
            className={`${fieldClass} appearance-none pr-10`}
          >
            {leaveTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2">
        <div>
          <label htmlFor="start-date" className="text-xs font-medium text-ink">
            Start Date
          </label>
          <input
            id="start-date"
            type="date"
            defaultValue="2026-12-22"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="end-date" className="text-xs font-medium text-ink">
            End Date
          </label>
          <input
            id="end-date"
            type="date"
            defaultValue="2026-12-23"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="reason" className="text-xs font-medium text-ink">
          Reason
        </label>
        <textarea
          id="reason"
          rows={4}
          defaultValue="Going out of town for a family matter..."
          className="mt-1 w-full resize-none rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand"
        />
      </div>

      {submitted && (
        <p
          role="status"
          className="animate-fade-up rounded-xl bg-success-soft px-4 py-3 text-xs font-medium text-success"
        >
          Pengajuan cuti berhasil dikirim.
        </p>
      )}

      <button
        type="submit"
        className="h-12 w-full rounded-xl bg-brand text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(72,56,172,0.8)] transition-all duration-200 hover:bg-brand-strong active:scale-[0.98]"
      >
        Submit Request
      </button>
    </form>
  );
}
