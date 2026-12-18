import 'package:flutter/material.dart';
import '../data.dart';
import '../theme.dart';
import '../widgets/common.dart';
import '../widgets/quick_actions.dart';
import 'chat_screen.dart';
import 'events_screen.dart';
import 'payslip_screen.dart';
import 'regulations_screen.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key, required this.onSelectTab});

  final ValueChanged<int> onSelectTab;

  void _openEvents(BuildContext context) {
    Navigator.of(context).push(
      MaterialPageRoute(builder: (_) => const EventsScreen()),
    );
  }

  @override
  Widget build(BuildContext context) {
    final nextEvent = companyEvents.firstWhere(
      (event) => event.upcoming,
      orElse: () => companyEvents.first,
    );

    return SingleChildScrollView(
      padding: const EdgeInsets.fromLTRB(20, 20, 20, 96),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Good Morning,',
                      style: TextStyle(fontSize: 14, color: AppColors.muted),
                    ),
                    SizedBox(height: 2),
                    Text(
                      'Budi Santoso 👋',
                      style: TextStyle(
                        fontSize: 22,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ],
                ),
              ),
              const AppIconButton(
                icon: Icons.notifications_none_rounded,
                badge: true,
              ),
            ],
          ),
          const SizedBox(height: 20),
          QuickActions(
            actions: [
              QuickAction(
                label: 'Request Leave',
                icon: Icons.assignment_outlined,
                onTap: () => onSelectTab(2),
              ),
              QuickAction(
                label: 'Payslip',
                icon: Icons.receipt_long_outlined,
                onTap: () => Navigator.of(context).push(
                  MaterialPageRoute(builder: (_) => const PayslipScreen()),
                ),
              ),
              QuickAction(
                label: 'HR Chat',
                icon: Icons.chat_bubble_outline_rounded,
                onTap: () => Navigator.of(context).push(
                  MaterialPageRoute(builder: (_) => const ChatScreen()),
                ),
              ),
              QuickAction(
                label: 'Regulations',
                icon: Icons.menu_book_outlined,
                onTap: () => Navigator.of(context).push(
                  MaterialPageRoute(builder: (_) => const RegulationsScreen()),
                ),
              ),
              QuickAction(
                label: 'Attendance',
                icon: Icons.event_available_outlined,
                onTap: () => onSelectTab(1),
              ),
              QuickAction(
                label: 'Profile',
                icon: Icons.person_outline_rounded,
                onTap: () => onSelectTab(3),
              ),
            ],
          ),
          const SizedBox(height: 24),
          SectionHeader(
            title: 'Upcoming Events',
            action: InkWell(
              onTap: () => _openEvents(context),
              child: const Row(
                children: [
                  Text(
                    'See All',
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w500,
                      color: AppColors.brand,
                    ),
                  ),
                  Icon(
                    Icons.chevron_right_rounded,
                    size: 16,
                    color: AppColors.brand,
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),
          InkWell(
            onTap: () => _openEvents(context),
            borderRadius: BorderRadius.circular(16),
            child: Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: AppColors.line),
              ),
              child: Row(
                children: [
                  Container(
                    width: 44,
                    height: 44,
                    decoration: BoxDecoration(
                      color: AppColors.brandSoft,
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: const Icon(
                      Icons.calendar_month_outlined,
                      color: AppColors.brand,
                      size: 22,
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          nextEvent.title,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                        const SizedBox(height: 2),
                        Text(
                          nextEvent.date,
                          style: const TextStyle(
                            fontSize: 12,
                            color: AppColors.muted,
                          ),
                        ),
                      ],
                    ),
                  ),
                  const Icon(
                    Icons.chevron_right_rounded,
                    size: 18,
                    color: AppColors.muted,
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 24),
          SectionHeader(
            title: 'Quick Stats',
            action: Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(8),
                border: Border.all(color: AppColors.line),
              ),
              child: const Row(
                children: [
                  Text(
                    'This Month',
                    style: TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.w500,
                      color: AppColors.muted,
                    ),
                  ),
                  SizedBox(width: 4),
                  Icon(
                    Icons.expand_more,
                    size: 14,
                    color: AppColors.muted,
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),
          GridView(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 2,
              mainAxisExtent: 64,
              mainAxisSpacing: 12,
              crossAxisSpacing: 12,
            ),
            children: const [
              StatCard(
                icon: Icons.person_add_alt_1_outlined,
                label: 'Present',
                value: '18 / 22',
                color: AppColors.success,
                background: AppColors.successSoft,
              ),
              StatCard(
                icon: Icons.calendar_month_outlined,
                label: 'Leave',
                value: '2 Days',
                color: AppColors.warning,
                background: AppColors.warningSoft,
              ),
              StatCard(
                icon: Icons.timer_outlined,
                label: 'Late',
                value: '1 Time',
                color: AppColors.warning,
                background: AppColors.warningSoft,
              ),
              StatCard(
                icon: Icons.person_off_outlined,
                label: 'Absent',
                value: '0 Day',
                color: AppColors.danger,
                background: AppColors.dangerSoft,
              ),
            ],
          ),
        ],
      ),
    );
  }
}
