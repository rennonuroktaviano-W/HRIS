import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export function PageHeader({
  title,
  backHref = "/home",
  right,
}: {
  title: string;
  backHref?: string | null;
  right?: React.ReactNode;
}) {
  return (
    <header className="flex items-center justify-between px-4 pb-3 pt-5">
      {backHref ? (
        <Link
          href={backHref}
          aria-label="Kembali"
          className="grid h-9 w-9 place-items-center rounded-full text-ink transition hover:bg-brand-soft active:scale-90"
        >
          <ChevronLeft className="h-5 w-5" />
        </Link>
      ) : (
        <span aria-hidden className="h-9 w-9" />
      )}
      <h1 className="text-[17px] font-semibold">{title}</h1>
      <div className="grid h-9 w-9 place-items-center">{right}</div>
    </header>
  );
}
