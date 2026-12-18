import 'dart:typed_data';
import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import '../theme.dart';
import 'fingerprint_sensor.dart';

class AttendanceEntry {
  const AttendanceEntry({required this.type, required this.time, this.photo});

  final String type;
  final String time;
  final Uint8List? photo;
}

enum _Step { capture, fingerprint, success }

class AttendanceSheet extends StatefulWidget {
  const AttendanceSheet({super.key, required this.type});

  final String type;

  @override
  State<AttendanceSheet> createState() => _AttendanceSheetState();
}

class _AttendanceSheetState extends State<AttendanceSheet> {
  final _picker = ImagePicker();
  _Step _step = _Step.capture;
  Uint8List? _photo;
  bool _busy = false;
  String? _error;

  String get _actionLabel =>
      widget.type == 'in' ? 'Absen Masuk' : 'Absen Keluar';

  Future<void> _takePhoto() async {
    setState(() {
      _busy = true;
      _error = null;
    });

    XFile? file;
    try {
      file = await _picker.pickImage(
        source: ImageSource.camera,
        preferredCameraDevice: CameraDevice.front,
        imageQuality: 80,
      );
    } catch (_) {
      file = null;
    }

    if (file == null) {
      try {
        file = await _picker.pickImage(
          source: ImageSource.gallery,
          imageQuality: 80,
        );
      } catch (_) {
        file = null;
      }
    }

    if (!mounted) return;
    if (file == null) {
      setState(() {
        _busy = false;
        _error = 'Kamera tidak tersedia. Coba lagi.';
      });
      return;
    }

    final bytes = await file.readAsBytes();
    if (!mounted) return;
    setState(() {
      _photo = bytes;
      _busy = false;
      _step = _Step.fingerprint;
    });
  }

  void _onVerified() {
    final time = MaterialLocalizations.of(
      context,
    ).formatTimeOfDay(TimeOfDay.now());
    final entry = AttendanceEntry(
      type: widget.type,
      time: time,
      photo: _photo,
    );
    setState(() => _step = _Step.success);
    Future.delayed(const Duration(milliseconds: 1200), () {
      if (mounted) Navigator.of(context).pop(entry);
    });
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(context).bottom),
      child: Container(
        decoration: const BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
        ),
        padding: const EdgeInsets.fromLTRB(20, 10, 20, 20),
        child: SafeArea(
          top: false,
          child: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Center(
                  child: Container(
                    width: 40,
                    height: 4,
                    decoration: BoxDecoration(
                      color: AppColors.line,
                      borderRadius: BorderRadius.circular(999),
                    ),
                  ),
                ),
                const SizedBox(height: 10),
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        _title,
                        style: const TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ),
                    IconButton(
                      onPressed: () => Navigator.of(context).pop(),
                      tooltip: 'Tutup',
                      icon: const Icon(Icons.close_rounded, size: 20),
                      color: AppColors.muted,
                    ),
                  ],
                ),
                Text(
                  _subtitle,
                  style: const TextStyle(fontSize: 12, color: AppColors.muted),
                ),
                const SizedBox(height: 16),
                if (_step == _Step.capture) ..._capture(),
                if (_step == _Step.fingerprint) ..._fingerprint(),
                if (_step == _Step.success) ..._success(),
              ],
            ),
          ),
        ),
      ),
    );
  }

  String get _title => switch (_step) {
    _Step.capture => 'Ambil Foto Absensi',
    _Step.fingerprint => 'Verifikasi Sidik Jari',
    _Step.success => 'Absensi Berhasil',
  };

  String get _subtitle => switch (_step) {
    _Step.capture =>
      '$_actionLabel · Ambil foto wajah kamu terlebih dahulu.',
    _Step.fingerprint =>
      '$_actionLabel · Tempelkan dan tahan jari pada sensor di layar.',
    _Step.success => '$_actionLabel · Data absensi sudah tercatat.',
  };

  List<Widget> _capture() => [
    Container(
      height: 180,
      decoration: BoxDecoration(
        color: AppColors.shell,
        borderRadius: BorderRadius.circular(16),
      ),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Icon(
            Icons.photo_camera_outlined,
            size: 40,
            color: AppColors.brand,
          ),
          const SizedBox(height: 8),
          const Text(
            'Kamera akan terbuka untuk mengambil foto',
            style: TextStyle(fontSize: 12, color: AppColors.muted),
          ),
        ],
      ),
    ),
    if (_error != null) ...[
      const SizedBox(height: 8),
      Text(
        _error!,
        style: const TextStyle(fontSize: 12, color: AppColors.danger),
      ),
    ],
    const SizedBox(height: 12),
    FilledButton.icon(
      onPressed: _busy ? null : _takePhoto,
      icon: const Icon(Icons.photo_camera_outlined, size: 18),
      label: Text(_busy ? 'Membuka kamera...' : 'Ambil Foto'),
    ),
  ];

  List<Widget> _fingerprint() => [
    const SizedBox(height: 8),
    Center(child: FingerprintSensor(onVerified: _onVerified)),
    const SizedBox(height: 12),
    const Text(
      'Tempelkan jari ke sensor di layar',
      textAlign: TextAlign.center,
      style: TextStyle(
        fontSize: 12,
        fontWeight: FontWeight.w500,
        color: AppColors.muted,
      ),
    ),
    const SizedBox(height: 4),
    const Text(
      'Sensor di layar ini hanya simulasi untuk demo.',
      textAlign: TextAlign.center,
      style: TextStyle(fontSize: 11, color: AppColors.muted),
    ),
  ];

  List<Widget> _success() => [
    const SizedBox(height: 8),
    Center(
      child: Container(
        width: 80,
        height: 80,
        decoration: const BoxDecoration(
          color: AppColors.success,
          shape: BoxShape.circle,
        ),
        child: const Icon(Icons.check_rounded, size: 40, color: Colors.white),
      ),
    ),
    const SizedBox(height: 14),
    Text(
      '${widget.type == 'in' ? 'Absen masuk' : 'Absen keluar'} berhasil dicatat',
      textAlign: TextAlign.center,
      style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600),
    ),
    const SizedBox(height: 4),
    const Text(
      'Foto dan sidik jari sudah terverifikasi.',
      textAlign: TextAlign.center,
      style: TextStyle(fontSize: 12, color: AppColors.muted),
    ),
  ];
}
