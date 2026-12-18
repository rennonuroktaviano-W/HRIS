import 'dart:async';
import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../theme.dart';

class FingerprintSensor extends StatefulWidget {
  const FingerprintSensor({
    super.key,
    required this.onVerified,
    this.size = 96,
    this.holdDuration = const Duration(milliseconds: 1200),
  });

  final VoidCallback onVerified;
  final double size;
  final Duration holdDuration;

  @override
  State<FingerprintSensor> createState() => _FingerprintSensorState();
}

class _FingerprintSensorState extends State<FingerprintSensor> {
  Timer? _timer;
  double _progress = 0;
  bool _verified = false;

  void _start() {
    if (_verified || _timer != null) return;
    final watch = Stopwatch()..start();
    _timer = Timer.periodic(const Duration(milliseconds: 30), (timer) {
      if (!mounted) {
        timer.cancel();
        return;
      }
      final progress = watch.elapsedMilliseconds / widget.holdDuration.inMilliseconds;
      setState(() => _progress = progress.clamp(0.0, 1.0));
      if (progress >= 1) {
        timer.cancel();
        _timer = null;
        setState(() => _verified = true);
        widget.onVerified();
      }
    });
  }

  void _cancel() {
    _timer?.cancel();
    _timer = null;
    if (!_verified) setState(() => _progress = 0);
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Semantics(
      button: true,
      label: 'Tempelkan jari untuk verifikasi sidik jari',
      child: GestureDetector(
        onTapDown: (_) => _start(),
        onTapUp: (_) => _cancel(),
        onTapCancel: _cancel,
        child: SizedBox(
          width: widget.size,
          height: widget.size,
          child: CustomPaint(
            painter: _RingPainter(progress: _progress),
            child: Center(
              child: AnimatedSwitcher(
                duration: const Duration(milliseconds: 200),
                child: Icon(
                  _verified ? Icons.check_rounded : Icons.fingerprint,
                  key: ValueKey(_verified),
                  size: widget.size * 0.34,
                  color: _verified
                      ? AppColors.success
                      : (_progress > 0 ? AppColors.brand : AppColors.muted),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _RingPainter extends CustomPainter {
  _RingPainter({required this.progress});

  final double progress;

  @override
  void paint(Canvas canvas, Size size) {
    final center = size.center(Offset.zero);
    final radius = size.width / 2 - 3;
    final background = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 6
      ..color = AppColors.brandSoft;
    canvas.drawCircle(center, radius, background);

    if (progress > 0) {
      final foreground = Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = 6
        ..strokeCap = StrokeCap.round
        ..color = AppColors.brand;
      canvas.drawArc(
        Rect.fromCircle(center: center, radius: radius),
        -math.pi / 2,
        2 * math.pi * progress,
        false,
        foreground,
      );
    }
  }

  @override
  bool shouldRepaint(_RingPainter oldDelegate) => oldDelegate.progress != progress;
}
