import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "HRIS - Smart HR. Better Work.",
    template: "%s | HRIS",
  },
  description:
    "Aplikasi HRIS untuk absensi, cuti, payroll, dan komunikasi HR dalam satu tempat.",
};

export const viewport: Viewport = {
  themeColor: "#5b4bc6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans text-ink">
        <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-shell shadow-[0_0_80px_rgba(72,56,172,0.18)]">
          {children}
        </div>
      </body>
    </html>
  );
}
