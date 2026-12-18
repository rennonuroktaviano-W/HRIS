import Link from "next/link";
import {
  Briefcase,
  Building2,
  ChevronRight,
  IdCard,
  LogOut,
  Mail,
  Phone,
} from "lucide-react";

const details = [
  { icon: IdCard, label: "Employee ID", value: "EMP-2024-018" },
  { icon: Briefcase, label: "Position", value: "Product Designer" },
  { icon: Building2, label: "Department", value: "Product & Design" },
  { icon: Mail, label: "Email", value: "budi.santoso@company.com" },
  { icon: Phone, label: "Phone", value: "+62 812-3456-7890" },
];

export default function ProfilePage() {
  return (
    <div className="flex flex-1 animate-fade-up flex-col px-5 pb-6 pt-6">
      <h1 className="text-[22px] font-bold">Profile</h1>

      <section className="mt-5 overflow-hidden rounded-2xl border border-line bg-white">
        <div className="bg-[linear-gradient(135deg,#6a58d6,#4c3bb4)] px-5 pb-5 pt-6 text-center text-white">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-white text-2xl font-bold text-brand ring-4 ring-white/25">
            BS
          </span>
          <h2 className="mt-3 text-lg font-bold">Budi Santoso</h2>
          <p className="text-xs text-white/80">
            Product Designer · Product &amp; Design
          </p>
        </div>

        <dl className="divide-y divide-line px-5">
          {details.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3 py-3.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <dt className="text-[11px] text-muted">{label}</dt>
                <dd className="truncate text-sm font-medium">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      <Link
        href="/"
        className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-white p-3.5 text-danger transition-all duration-200 hover:bg-danger-soft active:scale-[0.99]"
      >
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-danger-soft">
          <LogOut className="h-5 w-5" />
        </span>
        <span className="flex-1 text-sm font-medium">Log out</span>
        <ChevronRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
