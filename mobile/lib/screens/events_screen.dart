import 'package:flutter/material.dart';
import '../data.dart';
import '../theme.dart';
import '../widgets/common.dart';

class EventsScreen extends StatelessWidget {
  const EventsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final upcoming = companyEvents.where((event) => event.upcoming).toList();
    final past = companyEvents.where((event) => !event.upcoming).toList();

    return Scaffold(
      body: SafeArea(
        bottom: false,
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(20, 12, 20, 24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              PageHeader(
                title: 'Events & Announcements',
                onBack: () => Navigator.of(context).pop(),
              ),
              const SizedBox(height: 4),
              const Text(
                'Semua pengumuman dan agenda terbaru dari perusahaan.',
                style: TextStyle(fontSize: 14, color: AppColors.muted),
              ),
              const SizedBox(height: 20),
              _EventSection(title: 'Upcoming', items: upcoming),
              const SizedBox(height: 24),
              _EventSection(title: 'Past', items: past),
            ],
          ),
        ),
      ),
    );
  }
}

class _EventSection extends StatelessWidget {
  const _EventSection({required this.title, required this.items});

  final String title;
  final List<CompanyEvent> items;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          title,
          style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w600),
        ),
        const SizedBox(height: 12),
        for (final item in items) _EventCard(item: item),
      ],
    );
  }
}

class _EventCard extends StatelessWidget {
  const _EventCard({required this.item});

  final CompanyEvent item;

  @override
  Widget build(BuildContext context) {
    final isEvent = item.category == 'Event';
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppColors.line),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 44,
            height: 44,
            alignment: Alignment.center,
            decoration: BoxDecoration(
              color: isEvent ? AppColors.brandSoft : AppColors.warningSoft,
              borderRadius: BorderRadius.circular(12),
            ),
            child: Icon(
              isEvent ? Icons.calendar_month_outlined : Icons.campaign_outlined,
              color: isEvent ? AppColors.brand : AppColors.warning,
              size: 22,
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  item.title,
                  style: const TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.w600,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  item.description,
                  style: const TextStyle(
                    fontSize: 12,
                    height: 1.4,
                    color: AppColors.muted,
                  ),
                ),
                const SizedBox(height: 8),
                Row(
                  children: [
                    const Icon(
                      Icons.calendar_today_outlined,
                      size: 12,
                      color: AppColors.muted,
                    ),
                    const SizedBox(width: 4),
                    Text(
                      item.date,
                      style: const TextStyle(
                        fontSize: 11,
                        color: AppColors.muted,
                      ),
                    ),
                    const Spacer(),
                    Pill(
                      label: item.category,
                      background: isEvent
                          ? AppColors.brandSoft
                          : AppColors.warningSoft,
                      foreground: isEvent
                          ? AppColors.brand
                          : AppColors.warning,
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
