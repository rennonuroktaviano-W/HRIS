class CompanyEvent {
  const CompanyEvent({
    required this.title,
    required this.date,
    required this.category,
    required this.description,
    required this.upcoming,
  });

  final String title;
  final String date;
  final String category;
  final String description;
  final bool upcoming;
}

const companyEvents = <CompanyEvent>[
  CompanyEvent(
    title: 'Performance Review',
    date: 'Dec 20, 2026',
    category: 'Event',
    description: 'Sesi penilaian kinerja kuartal terakhir bersama atasan langsung.',
    upcoming: true,
  ),
  CompanyEvent(
    title: 'Christmas & New Year Holiday',
    date: 'Dec 25, 2026',
    category: 'Announcement',
    description: 'Kantor tutup mulai 25 Desember 2026 dan buka kembali 2 Januari 2027.',
    upcoming: true,
  ),
  CompanyEvent(
    title: 'Town Hall Q4',
    date: 'Dec 18, 2026',
    category: 'Event',
    description: 'Rapat seluruh karyawan membahas hasil kuartal dan rencana tahun depan.',
    upcoming: false,
  ),
  CompanyEvent(
    title: 'Health Insurance Update',
    date: 'Dec 10, 2026',
    category: 'Announcement',
    description: 'Pembaruan paket asuransi kesehatan untuk seluruh karyawan tetap.',
    upcoming: false,
  ),
  CompanyEvent(
    title: 'Year-End Payroll Cut-off',
    date: 'Nov 28, 2026',
    category: 'Announcement',
    description: 'Batas akhir pengajuan lembur dan reimbursement sebelum penutupan payroll.',
    upcoming: false,
  ),
];

class RegulationDoc {
  const RegulationDoc({
    required this.title,
    required this.category,
    required this.date,
  });

  final String title;
  final String category;
  final String date;
}

const regulations = <RegulationDoc>[
  RegulationDoc(title: 'Employee Code of Conduct', category: 'Policy', date: 'Dec 10, 2026'),
  RegulationDoc(title: 'Working Hours Regulation', category: 'Policy', date: 'Dec 5, 2026'),
  RegulationDoc(title: 'Leave Policy', category: 'Policy', date: 'Nov 28, 2026'),
  RegulationDoc(title: 'Data Protection Policy', category: 'Law', date: 'Nov 20, 2026'),
  RegulationDoc(title: 'Company Handbook', category: 'Others', date: 'Nov 12, 2026'),
];

class ChatThread {
  const ChatThread({
    required this.name,
    required this.message,
    required this.time,
    this.unread = 0,
  });

  final String name;
  final String message;
  final String time;
  final int unread;
}

const chatThreads = <ChatThread>[
  ChatThread(name: 'HR Department', message: 'Untuk pengajuan cuti, bisa...', time: '09:24', unread: 2),
  ChatThread(name: 'IT Support', message: 'Siap, akan kami bantu.', time: 'Kemarin'),
  ChatThread(name: 'Management', message: 'Rapat divisi besok jam 10.', time: 'Kemarin'),
  ChatThread(name: 'General', message: 'Pengumuman terbaru...', time: 'Sen, 15 Des'),
];

class AttendanceRecord {
  const AttendanceRecord({required this.date, required this.time});

  final String date;
  final String time;
}

const attendanceHistory = <AttendanceRecord>[
  AttendanceRecord(date: 'Mon, Dec 16, 2026', time: '08:00 - 17:00'),
  AttendanceRecord(date: 'Thu, Dec 12, 2026', time: '08:05 - 17:02'),
];

class PayRecord {
  const PayRecord({required this.month, required this.amount});

  final String month;
  final String amount;
}

const payHistory = <PayRecord>[
  PayRecord(month: 'November 2026', amount: 'Rp 9.000.000'),
  PayRecord(month: 'October 2026', amount: 'Rp 9.000.000'),
];
