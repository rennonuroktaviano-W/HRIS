import 'package:flutter/material.dart';
import '../data.dart';
import '../format.dart';
import '../theme.dart';
import '../widgets/attendance_sheet.dart';
import '../widgets/common.dart';

class AttendanceScreen extends StatefulWidget {
  const AttendanceScreen({super.key});

  @override
  State<AttendanceScreen> createState() => _AttendanceScreenState();
}

class _AttendanceScreenState extends State<AttendanceScreen> {
  final _entries = <AttendanceEntry>[];

  List<AttendanceEntry> get _checkIns =>
      _entries.where((entry) => entry.type == 'in').toList();

  AttendanceEntry? get _checkOut {
    for (final entry in _entries) {
      if (entry.type == 'out') return entry;
    }
    return null;
  }

  Future<void> _openSheet(String type) async {
    final entry = await showModalBottomSheet<AttendanceEntry>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => AttendanceSheet(type: type),
    );
    if (entry != null && mounted) {
      setState(() => _entries.add(entry));
    }
  }

  @override
  Widget build(BuildContext context) {
    final checkIns = _checkIns;
    final checkOut = _checkOut;
    final allDone = checkOut != null;
    final present = checkIns.isNotEmpty;
    final status = allDone
        ? 'Checked out'
        : (present ? 'Present' : 'Not checked in');

    return SingleChildScrollView(
      padding: const EdgeInsets.fromLTRB(20, 12, 20, 96),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          PageHeader(
            title: 'Attendance',
            action: IconAction(
              icon: Icons.calendar_month_outlined,
              onTap: () {},
            ),
          ),
          const SizedBox(height: 8),
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              gradient: brandGradient,
              borderRadius: BorderRadius.circular(16),
              boxShadow: [
                BoxShadow(
                  color: AppColors.brand.withValues(alpha: 0.35),
                  blurRadius: 24,
                  offset: const Offset(0, 12),
                ),
              ],
            ),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        'Today',
                        style: TextStyle(fontSize: 12, color: Colors.white70),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        formatShortDate(DateTime.now()),
                        style: const TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w500,
                          color: Colors.white,
                        ),
                      ),
                    ],
                  ),
                ),
                Pill(
                  label: status,
                  background: present && !allDone
                      ? AppColors.success
                      : Colors.white.withValues(alpha: 0.18),
                  foreground: Colors.white,
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: AppColors.line),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Row(
                  children: [
                    const Expanded(
                      child: Text(
                        'Absensi Hari Ini',
                        style: TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                    Text(
                      'Masuk ${checkIns.length}/2 · Keluar ${checkOut != null ? 1 : 0}/1',
                      style: const TextStyle(
                        fontSize: 11,
                        color: AppColors.muted,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                if (_entries.isEmpty)
                  Container(
                    padding: const EdgeInsets.all(10),
                    decoration: BoxDecoration(
                      color: AppColors.brandSofter,
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: const Text(
                      'Belum ada absensi. Lakukan absen masuk dengan foto dan konfirmasi sidik jari.',
                      style: TextStyle(fontSize: 12, color: AppColors.muted),
                    ),
                  ),
                for (final entry in _entries)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 8),
                    child: Row(
                      children: [
                        ClipRRect(
                          borderRadius: BorderRadius.circular(8),
                          child: SizedBox(
                            width: 36,
                            height: 36,
                            child: entry.photo != null
                                ? Image.memory(
                                    entry.photo!,
                                    fit: BoxFit.cover,
                                    gaplessPlayback: true,
                                  )
                                : Container(
                                    color: AppColors.brandSoft,
                                    child: const Icon(
                                      Icons.person_outline_rounded,
                                      size: 18,
                                      color: AppColors.brand,
                                    ),
                                  ),
                          ),
                        ),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                entry.type == 'in'
                                    ? 'Absen Masuk'
                                    : 'Absen Keluar',
                                style: const TextStyle(
                                  fontSize: 12,
                                  fontWeight: FontWeight.w600,
                                ),
                              ),
                              Text(
                                entry.time,
                                style: const TextStyle(
                                  fontSize: 11,
                                  color: AppColors.muted,
                                ),
                              ),
                            ],
                          ),
                        ),
                        Container(
                          width: 24,
                          height: 24,
                          decoration: const BoxDecoration(
                            color: AppColors.successSoft,
                            shape: BoxShape.circle,
                          ),
                          child: const Icon(
                            Icons.check_rounded,
                            size: 14,
                            color: AppColors.success,
                          ),
                        ),
                      ],
                    ),
                  ),
                const SizedBox(height: 4),
                Row(
                  children: [
                    Expanded(
                      child: FilledButton.icon(
                        onPressed: checkIns.length >= 2 || allDone
                            ? null
                            : () => _openSheet('in'),
                        icon: const Icon(Icons.login_rounded, size: 16),
                        label: const Text(
                          'Absen Masuk',
                          style: TextStyle(fontSize: 13),
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: checkIns.isEmpty || allDone
                            ? null
                            : () => _openSheet('out'),
                        icon: const Icon(Icons.logout_rounded, size: 16),
                        label: const Text(
                          'Absen Keluar',
                          style: TextStyle(fontSize: 13),
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          const SectionHeader(
            title: 'Attendance History',
            action: Text(
              'See All',
              style: TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w500,
                color: AppColors.brand,
              ),
            ),
          ),
          const SizedBox(height: 12),
          for (final record in attendanceHistory)
            Container(
              margin: const EdgeInsets.only(bottom: 12),
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: AppColors.line),
              ),
              child: Row(
                children: [
                  Container(
                    width: 40,
                    height: 40,
                    decoration: const BoxDecoration(
                      color: AppColors.successSoft,
                      shape: BoxShape.circle,
                    ),
                    child: const Icon(
                      Icons.check_rounded,
                      size: 20,
                      color: AppColors.success,
                    ),
                  ),
                  const SizedBox(width: 12),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        record.date,
                        style: const TextStyle(
                          fontSize: 13,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                      Text(
                        record.time,
                        style: const TextStyle(
                          fontSize: 11,
                          color: AppColors.muted,
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
        ],
      ),
    );
  }
}
