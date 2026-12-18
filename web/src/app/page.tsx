import Link from "next/link";
import { Eye, Lock, Mail, Users } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh flex-col">
      <section className="relative flex min-h-[300px] flex-1 animate-fade-in flex-col items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#6d5bd8_0%,#4c3bb4_55%,#2a1f6b_100%)] px-6 py-14 text-white">
        <span
          aria-hidden
          className="absolute -left-16 top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl"
        />
        <span
          aria-hidden
          className="absolute -right-10 bottom-0 h-52 w-52 rounded-full bg-white/10 blur-2xl"
        />
        <div className="relative grid h-20 w-20 animate-scale-in place-items-center rounded-[26px] bg-white/15 ring-1 ring-white/30 backdrop-blur">
          <Users className="h-10 w-10" strokeWidth={2} />
        </div>
        <h1 className="relative mt-5 text-4xl font-bold tracking-tight">HRIS</h1>
        <p className="relative mt-1 text-sm text-white/80">
          Smart HR. Better Work.
        </p>
      </section>

      <section className="-mt-8 animate-fade-up rounded-t-[32px] bg-white px-6 pb-10 pt-7">
        <h2 className="text-[22px] font-bold">Welcome Back!</h2>
        <p className="mt-1 text-sm text-muted">
          Login to your account to continue
        </p>

        <form className="mt-6 space-y-3">
          <div className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="email"
              placeholder="Email Address"
              autoComplete="email"
              className="h-12 w-full rounded-xl border border-line bg-white pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-muted focus:border-brand"
            />
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              className="h-12 w-full rounded-xl border border-line bg-white pl-11 pr-11 text-sm outline-none transition-colors placeholder:text-muted focus:border-brand"
            />
            <button
              type="button"
              aria-label="Tampilkan password"
              className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted transition hover:bg-brand-soft hover:text-brand active:scale-90"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>
          <Link
            href="/home"
            className="mt-1 flex h-12 items-center justify-center rounded-xl bg-brand text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(72,56,172,0.8)] transition-all duration-200 hover:bg-brand-strong active:scale-[0.98]"
          >
            Login
          </Link>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-muted">
          <span className="h-px flex-1 bg-line" />
          or continue with
          <span className="h-px flex-1 bg-line" />
        </div>

        <button
          type="button"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-line bg-white text-sm font-medium transition-all duration-200 hover:bg-brand-softer active:scale-[0.98]"
        >
          <span className="bg-[linear-gradient(135deg,#4285f4_0%,#34a853_40%,#fbbc05_70%,#ea4335_100%)] bg-clip-text text-lg font-bold text-transparent">
            G
          </span>
          Continue with Google
        </button>

        <p className="mt-6 text-center text-xs text-muted">
          Don&apos;t have an account?{" "}
          <span className="font-semibold text-brand">Contact HR</span>
        </p>
      </section>
    </main>
  );
}
