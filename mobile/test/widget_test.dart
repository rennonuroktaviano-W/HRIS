import 'package:flutter_test/flutter_test.dart';
import 'package:hris_mobile/main.dart';

void main() {
  testWidgets('menampilkan halaman login', (tester) async {
    await tester.pumpWidget(const HrisApp());
    expect(find.text('Welcome Back!'), findsOneWidget);
    expect(find.text('Login'), findsOneWidget);
  });
}
