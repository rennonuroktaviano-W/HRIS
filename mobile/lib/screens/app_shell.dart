import 'package:flutter/material.dart';
import '../widgets/bottom_nav.dart';
import 'attendance_screen.dart';
import 'home_screen.dart';
import 'leave_screen.dart';
import 'profile_screen.dart';

class AppShell extends StatefulWidget {
  const AppShell({super.key});

  @override
  State<AppShell> createState() => _AppShellState();
}

class _AppShellState extends State<AppShell> {
  int _index = 0;

  void _select(int index) => setState(() => _index = index);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      extendBody: true,
      body: SafeArea(
        bottom: false,
        child: IndexedStack(
          index: _index,
          children: [
            HomeScreen(onSelectTab: _select),
            const AttendanceScreen(),
            const LeaveScreen(),
            const ProfileScreen(),
          ],
        ),
      ),
      bottomNavigationBar: FloatingBottomNav(
        index: _index,
        onChanged: _select,
      ),
    );
  }
}
