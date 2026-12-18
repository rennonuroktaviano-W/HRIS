export type CompanyEvent = {
  title: string;
  date: string;
  category: "Event" | "Announcement";
  description: string;
  status: "upcoming" | "past";
};

export const companyEvents: CompanyEvent[] = [
  {
    title: "Performance Review",
    date: "Dec 20, 2026",
    category: "Event",
    description: "Sesi penilaian kinerja kuartal terakhir bersama atasan langsung.",
    status: "upcoming",
  },
  {
    title: "Christmas & New Year Holiday",
    date: "Dec 25, 2026",
    category: "Announcement",
    description:
      "Kantor tutup mulai 25 Desember 2026 dan buka kembali 2 Januari 2027.",
    status: "upcoming",
  },
  {
    title: "Town Hall Q4",
    date: "Dec 18, 2026",
    category: "Event",
    description:
      "Rapat seluruh karyawan membahas hasil kuartal dan rencana tahun depan.",
    status: "past",
  },
  {
    title: "Health Insurance Update",
    date: "Dec 10, 2026",
    category: "Announcement",
    description: "Pembaruan paket asuransi kesehatan untuk seluruh karyawan tetap.",
    status: "past",
  },
  {
    title: "Year-End Payroll Cut-off",
    date: "Nov 28, 2026",
    category: "Announcement",
    description:
      "Batas akhir pengajuan lembur dan reimbursement sebelum penutupan payroll.",
    status: "past",
  },
];
