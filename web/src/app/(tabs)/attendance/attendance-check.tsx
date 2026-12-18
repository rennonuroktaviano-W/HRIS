"use client";

import { useEffect, useRef, useState } from "react";
import {
  Camera,
  Check,
  Fingerprint,
  LogIn,
  LogOut,
  RefreshCw,
  X,
} from "lucide-react";

type Entry = {
  id: number;
  type: "in" | "out";
  time: string;
  photo: string;
};

type Step = "idle" | "camera" | "fingerprint" | "success";

const HOLD_MS = 1200;

export function AttendanceCheck() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [step, setStep] = useState<Step>("idle");
  const [pending, setPending] = useState<"in" | "out">("in");
  const [photo, setPhoto] = useState<string | null>(null);
  const [today, setToday] = useState<string | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraKey, setCameraKey] = useState(0);
  const [progress, setProgress] = useState(0);
  const [verified, setVerified] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const holdTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const checkIns = entries.filter((entry) => entry.type === "in");
  const checkOut = entries.find((entry) => entry.type === "out");
  const allDone = checkOut !== undefined;

  useEffect(() => {
    const frame = requestAnimationFrame(() =>
      setToday(
        new Date().toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      ),
    );
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(
    () => () => {
      if (holdTimer.current) clearInterval(holdTimer.current);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (step !== "camera") return;
    let stream: MediaStream | null = null;
    let cancelled = false;

    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) return;

    const attach = (media: MediaStream) => {
      stream = media;
      const video = videoRef.current;
      if (!video || cancelled) return;
      video.srcObject = media;
      video.play().catch(() => undefined);
      setCameraError(null);
    };

    const watchdog = setTimeout(() => {
      if (cancelled) return;
      setCameraError((current) =>
        current ??
        "Kamera belum merespons. Pastikan izin kamera diizinkan di browser, lalu klik Coba lagi.",
      );
    }, 8000);

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: "user" }, audio: false })
      .then(attach)
      .catch((error: DOMException) => {
        if (cancelled) return;
        if (error.name === "OverconstrainedError") {
          navigator.mediaDevices
            .getUserMedia({ video: true, audio: false })
            .then(attach)
            .catch(() => setCameraError("Kamera tidak bisa diakses."));
          return;
        }
        const messages: Record<string, string> = {
          NotAllowedError:
            "Izin kamera ditolak. Izinkan akses kamera di browser lalu coba lagi.",
          NotFoundError: "Kamera tidak ditemukan di perangkat ini.",
          NotReadableError: "Kamera sedang dipakai aplikasi lain.",
          SecurityError: "Kamera diblokir oleh browser.",
        };
        setCameraError(
          messages[error.name] ?? "Kamera tidak bisa diakses. Coba lagi.",
        );
      });

    return () => {
      cancelled = true;
      clearTimeout(watchdog);
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [step, cameraKey]);

  function start(type: "in" | "out") {
    setPending(type);
    setPhoto(null);
    setProgress(0);
    setVerified(false);
    setCameraReady(false);
    setCameraError(
      !window.isSecureContext
        ? "Kamera hanya bisa dibuka lewat localhost atau HTTPS."
        : !navigator.mediaDevices?.getUserMedia
          ? "Kamera tidak didukung browser ini."
          : null,
    );
    setCameraKey((key) => key + 1);
    setStep("camera");
  }

  function close() {
    setStep("idle");
    setProgress(0);
    setVerified(false);
  }

  function capture() {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    canvas.getContext("2d")?.drawImage(video, 0, 0, canvas.width, canvas.height);
    setPhoto(canvas.toDataURL("image/jpeg", 0.8));
    setStep("fingerprint");
  }

  function complete() {
    const time = new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setEntries((previous) => [
      ...previous,
      { id: Date.now(), type: pending, time, photo: photo ?? "" },
    ]);
    setStep("success");
    closeTimer.current = setTimeout(() => {
      setStep("idle");
      setProgress(0);
      setVerified(false);
    }, 1400);
  }

  function startHold() {
    if (verified || holdTimer.current) return;
    const startedAt = Date.now();
    holdTimer.current = setInterval(() => {
      const value = Math.min(100, ((Date.now() - startedAt) / HOLD_MS) * 100);
      setProgress(value);
      if (value >= 100) {
        if (holdTimer.current) clearInterval(holdTimer.current);
        holdTimer.current = null;
        setVerified(true);
        complete();
      }
    }, 30);
  }

  function cancelHold() {
    if (holdTimer.current) {
      clearInterval(holdTimer.current);
      holdTimer.current = null;
    }
    setProgress((value) => (value >= 100 ? value : 0));
  }

  const status = allDone
    ? { label: "Checked out", className: "bg-white/15" }
    : checkIns.length > 0
      ? { label: "Present", className: "bg-success" }
      : { label: "Not checked in", className: "bg-white/15" };

  return (
    <>
      <div className="rounded-2xl bg-[linear-gradient(135deg,#6a58d6,#4c3bb4)] p-4 text-white shadow-[0_14px_28px_-14px_rgba(72,56,172,0.8)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs text-white/70">Today</p>
            <p className="text-sm font-medium">{today ?? "Today"}</p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-[11px] font-semibold ${status.className}`}
          >
            {status.label}
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-white p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold">Absensi Hari Ini</p>
          <span className="text-[11px] text-muted">
            Masuk {checkIns.length}/2 · Keluar {checkOut ? 1 : 0}/1
          </span>
        </div>

        <div className="mt-3 space-y-2">
          {entries.length === 0 && (
            <p className="rounded-xl bg-brand-softer px-3 py-2.5 text-xs leading-relaxed text-muted">
              Belum ada absensi. Lakukan absen masuk dengan foto dan
              konfirmasi sidik jari.
            </p>
          )}
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="flex animate-fade-up items-center gap-3 rounded-xl bg-brand-softer/70 p-2"
            >
              <span
                aria-hidden
                className="h-9 w-9 shrink-0 rounded-lg bg-brand-soft bg-cover bg-center"
                style={
                  entry.photo
                    ? { backgroundImage: `url(${entry.photo})` }
                    : undefined
                }
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold">
                  {entry.type === "in" ? "Absen Masuk" : "Absen Keluar"}
                </p>
                <p className="text-[11px] text-muted">{entry.time}</p>
              </div>
              <span className="grid h-6 w-6 place-items-center rounded-full bg-success-soft text-success">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => start("in")}
            disabled={checkIns.length >= 2 || allDone}
            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-brand text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-strong active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-brand-soft disabled:text-brand/50"
          >
            <LogIn className="h-4 w-4" />
            Absen Masuk
          </button>
          <button
            type="button"
            onClick={() => start("out")}
            disabled={checkIns.length === 0 || allDone}
            className="flex h-11 items-center justify-center gap-2 rounded-xl border border-brand/30 bg-white text-sm font-semibold text-brand transition-all duration-200 hover:bg-brand-soft active:scale-[0.98] disabled:cursor-not-allowed disabled:border-line disabled:text-muted/50"
          >
            <LogOut className="h-4 w-4" />
            Absen Keluar
          </button>
        </div>
      </div>

      {step !== "idle" && (
        <div className="fixed inset-0 z-50 m-0 flex items-end justify-center">
          <div
            aria-hidden
            onClick={close}
            className="absolute inset-0 animate-fade-in bg-ink/45 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="attendance-dialog-title"
            className="relative max-h-[92dvh] w-full max-w-[430px] animate-fade-up overflow-y-auto rounded-t-3xl bg-white p-5 pb-7"
          >
            <span
              aria-hidden
              className="mx-auto mb-3 block h-1 w-10 rounded-full bg-line"
            />
            <div className="flex items-center justify-between">
              <h2
                id="attendance-dialog-title"
                className="text-base font-bold"
              >
                {step === "camera"
                  ? "Ambil Foto Absensi"
                  : step === "fingerprint"
                    ? "Verifikasi Sidik Jari"
                    : "Absensi Berhasil"}
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label="Tutup"
                className="grid h-8 w-8 place-items-center rounded-full text-muted transition hover:bg-brand-soft hover:text-brand active:scale-90"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-1 text-xs text-muted">
              {pending === "in" ? "Absen Masuk" : "Absen Keluar"} ·{" "}
              {step === "camera"
                ? "Ambil foto wajah kamu terlebih dahulu."
                : step === "fingerprint"
                  ? "Tempelkan dan tahan jari pada sensor di layar."
                  : "Data absensi sudah tercatat."}
            </p>

            {step === "camera" && (
              <>
                <div className="relative mt-4 overflow-hidden rounded-2xl bg-ink/5">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    onLoadedMetadata={() => setCameraReady(true)}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  {!cameraReady && (
                    <div className="absolute inset-0 grid place-items-center p-4 text-center text-xs text-muted">
                      {cameraError ?? "Menyalakan kamera..."}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={capture}
                  disabled={!cameraReady}
                  className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-strong active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-brand-soft disabled:text-brand/50"
                >
                  <Camera className="h-4 w-4" />
                  Ambil Foto
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCameraReady(false);
                    setCameraError(
                      !window.isSecureContext
                        ? "Kamera hanya bisa dibuka lewat localhost atau HTTPS."
                        : null,
                    );
                    setCameraKey((key) => key + 1);
                  }}
                  className="mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-line text-xs font-medium text-brand transition hover:bg-brand-soft active:scale-[0.99]"
                >
                  <RefreshCw className="h-4 w-4" />
                  Coba lagi kamera
                </button>
              </>
            )}

            {step === "fingerprint" && (
              <div className="mt-5 text-center">
                <div
                  role="button"
                  tabIndex={0}
                  aria-label="Tempelkan jari untuk verifikasi sidik jari"
                  onPointerDown={(event) => {
                    event.preventDefault();
                    startHold();
                  }}
                  onPointerUp={cancelHold}
                  onPointerLeave={cancelHold}
                  onPointerCancel={cancelHold}
                  onKeyDown={(event) => {
                    if (event.key === " " || event.key === "Enter") {
                      event.preventDefault();
                      startHold();
                    }
                  }}
                  onKeyUp={cancelHold}
                  className="mx-auto grid h-24 w-24 touch-none select-none place-items-center rounded-full transition-transform active:scale-95"
                  style={{
                    background: `conic-gradient(#5b4bc6 ${progress}%, #ece9fb 0)`,
                  }}
                >
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-white">
                    {verified ? (
                      <Check
                        className="h-8 w-8 animate-scale-in text-success"
                        strokeWidth={2.5}
                      />
                    ) : (
                      <Fingerprint
                        className={`h-8 w-8 transition-colors ${
                          progress > 0 ? "text-brand" : "text-muted"
                        }`}
                      />
                    )}
                  </div>
                </div>
                <p className="mt-3 text-xs font-medium text-muted">
                  {verified
                    ? "Sidik jari terverifikasi"
                    : progress > 0
                      ? "Tahan jari di layar..."
                      : "Tempelkan jari ke sensor di layar"}
                </p>
                <p className="mt-1 text-[11px] text-muted/80">
                  Sensor di layar ini hanya simulasi untuk demo.
                </p>
              </div>
            )}

            {step === "success" && (
              <div className="mt-6 flex flex-col items-center text-center">
                <span className="grid h-20 w-20 animate-scale-in place-items-center rounded-full bg-success text-white shadow-[0_12px_26px_-10px_rgba(34,197,94,0.7)]">
                  <Check className="h-10 w-10" strokeWidth={3} />
                </span>
                <p className="mt-4 text-sm font-semibold">
                  {pending === "in" ? "Absen masuk" : "Absen keluar"} berhasil
                  dicatat
                </p>
                <p className="mt-1 text-xs text-muted">
                  Foto dan sidik jari sudah terverifikasi.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
