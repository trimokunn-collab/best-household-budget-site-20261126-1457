// Data contoh Kantong Keluarga — keluarga Budi (ayah + ibu + 1 anak).
// Semua angka dalam rupiah. Total kategori = jumlah transaksinya,
// total pengeluaran = jumlah semua kategori, sisa = pemasukan − pengeluaran.

export function fmtIDR(n) {
  const v = Math.round(Number(n) || 0);
  return 'Rp' + v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function fmtPct(n) {
  return (Math.round(n * 10) / 10).toString().replace('.', ',') + '%';
}

// Kategori pengeluaran: golongan "kebutuhan" atau "keinginan" (aturan 50/30/20).
export const CATEGORIES = [
  { id: 'makan', label: 'Makan & Dapur', group: 'kebutuhan', color: '#2e7d4f' },
  { id: 'transport', label: 'Transportasi', group: 'kebutuhan', color: '#1f6f8b' },
  { id: 'rumah', label: 'Rumah (Listrik, Air, Internet)', group: 'kebutuhan', color: '#7a5c2e' },
  { id: 'pendidikan', label: 'Pendidikan', group: 'kebutuhan', color: '#5b4a8a' },
  { id: 'kesehatan', label: 'Kesehatan', group: 'kebutuhan', color: '#b03a5b' },
  { id: 'hiburan', label: 'Hiburan', group: 'keinginan', color: '#c47f17' },
  { id: 'lainnya', label: 'Pakaian & Lainnya', group: 'keinginan', color: '#6b7280' },
];

export const MONTH_ORDER = ['2026-09', '2026-10', '2026-11'];
export const MONTH_LABELS = {
  '2026-09': 'September 2026',
  '2026-10': 'Oktober 2026',
  '2026-11': 'November 2026',
};

// Transaksi: [tanggal, nama, kategori, jumlah]. Jumlah per kategori
// sudah dihitung agar sama dengan total yang disebut di PRD.
export const MONTHS = {
  '2026-11': {
    income: [
      { name: 'Gaji Ayah', amount: 6000000 },
      { name: 'Gaji Ibu', amount: 2500000 },
    ],
    transactions: [
      ['2026-11-02', 'Belanja pasar (mingguan)', 'makan', 550000],
      ['2026-11-03', 'Bensin motor', 'transport', 300000],
      ['2026-11-04', 'SPP anak', 'pendidikan', 600000],
      ['2026-11-05', 'Belanja bulanan supermarket', 'makan', 800000],
      ['2026-11-06', 'Listrik PLN', 'rumah', 350000],
      ['2026-11-07', 'Ojek online', 'transport', 200000],
      ['2026-11-08', 'Jajan & makan luar', 'makan', 450000],
      ['2026-11-09', 'Les privat anak', 'pendidikan', 300000],
      ['2026-11-10', 'Air PDAM', 'rumah', 120000],
      ['2026-11-11', 'Beras 20 kg', 'makan', 260000],
      ['2026-11-12', 'BPJS Kesehatan', 'kesehatan', 150000],
      ['2026-11-13', 'Internet WiFi', 'rumah', 250000],
      ['2026-11-14', 'Nonton bioskop', 'hiburan', 150000],
      ['2026-11-15', 'Gas LPG + galon', 'makan', 140000],
      ['2026-11-16', 'Servis motor', 'transport', 150000],
      ['2026-11-17', 'Pakaian anak', 'lainnya', 200000],
      ['2026-11-18', 'Streaming (2 layanan)', 'hiburan', 100000],
      ['2026-11-19', 'Obat & vitamin', 'kesehatan', 100000],
      ['2026-11-20', 'Sayur & lauk harian', 'makan', 200000],
      ['2026-11-21', 'Main ke mal', 'hiburan', 150000],
      ['2026-11-22', 'Pulsa HP', 'lainnya', 100000],
      ['2026-11-23', 'Parkir & tol', 'transport', 100000],
    ],
  },
  '2026-10': {
    income: [
      { name: 'Gaji Ayah', amount: 6000000 },
      { name: 'Gaji Ibu', amount: 2500000 },
    ],
    transactions: [
      ['2026-10-02', 'Belanja pasar (mingguan)', 'makan', 500000],
      ['2026-10-03', 'Bensin motor', 'transport', 280000],
      ['2026-10-04', 'SPP anak', 'pendidikan', 600000],
      ['2026-10-05', 'Belanja bulanan supermarket', 'makan', 750000],
      ['2026-10-06', 'Listrik PLN', 'rumah', 330000],
      ['2026-10-07', 'Ojek online', 'transport', 180000],
      ['2026-10-08', 'Jajan & makan luar', 'makan', 450000],
      ['2026-10-09', 'Les privat anak', 'pendidikan', 300000],
      ['2026-10-10', 'Air PDAM', 'rumah', 120000],
      ['2026-10-11', 'Beras 20 kg', 'makan', 260000],
      ['2026-10-12', 'BPJS Kesehatan', 'kesehatan', 150000],
      ['2026-10-13', 'Internet WiFi', 'rumah', 250000],
      ['2026-10-14', 'Nonton bioskop', 'hiburan', 120000],
      ['2026-10-15', 'Gas LPG + galon', 'makan', 140000],
      ['2026-10-16', 'Servis motor', 'transport', 140000],
      ['2026-10-17', 'Pakaian anak', 'lainnya', 150000],
      ['2026-10-18', 'Streaming (2 layanan)', 'hiburan', 100000],
      ['2026-10-19', 'Obat & vitamin', 'kesehatan', 150000],
      ['2026-10-20', 'Sayur & lauk harian', 'makan', 200000],
      ['2026-10-21', 'Main ke mal', 'hiburan', 130000],
      ['2026-10-22', 'Pulsa HP', 'lainnya', 100000],
      ['2026-10-23', 'Parkir & tol', 'transport', 100000],
    ],
  },
  '2026-09': {
    income: [
      { name: 'Gaji Ayah', amount: 6000000 },
      { name: 'Gaji Ibu', amount: 2500000 },
    ],
    transactions: [
      ['2026-09-02', 'Belanja pasar (mingguan)', 'makan', 550000],
      ['2026-09-03', 'Bensin motor', 'transport', 300000],
      ['2026-09-04', 'SPP anak', 'pendidikan', 600000],
      ['2026-09-05', 'Belanja bulanan supermarket', 'makan', 750000],
      ['2026-09-06', 'Listrik PLN', 'rumah', 340000],
      ['2026-09-07', 'Ojek online', 'transport', 180000],
      ['2026-09-08', 'Jajan & makan luar', 'makan', 450000],
      ['2026-09-09', 'Les privat anak', 'pendidikan', 300000],
      ['2026-09-10', 'Air PDAM', 'rumah', 120000],
      ['2026-09-11', 'Beras 20 kg', 'makan', 260000],
      ['2026-09-12', 'BPJS Kesehatan', 'kesehatan', 150000],
      ['2026-09-13', 'Internet WiFi', 'rumah', 250000],
      ['2026-09-14', 'Nonton bioskop', 'hiburan', 130000],
      ['2026-09-15', 'Gas LPG + galon', 'makan', 140000],
      ['2026-09-16', 'Servis motor', 'transport', 140000],
      ['2026-09-17', 'Pakaian anak', 'lainnya', 180000],
      ['2026-09-18', 'Streaming (2 layanan)', 'hiburan', 100000],
      ['2026-09-19', 'Obat & vitamin', 'kesehatan', 50000],
      ['2026-09-20', 'Sayur & lauk harian', 'makan', 200000],
      ['2026-09-21', 'Main ke mal', 'hiburan', 150000],
      ['2026-09-22', 'Pulsa HP', 'lainnya', 100000],
      ['2026-09-23', 'Parkir & tol', 'transport', 100000],
    ],
  },
};

// Anggaran (rencana) per kategori, sama untuk ketiga bulan contoh.
export const BUDGETS = {
  makan: 2500000,
  transport: 800000,
  rumah: 750000,
  pendidikan: 900000,
  kesehatan: 300000,
  hiburan: 450000,
  lainnya: 350000,
};

// Target tabungan keluarga Budi.
export const GOALS = [
  { id: 'darurat', name: 'Dana Darurat', note: '6× pengeluaran bulanan, untuk keadaan tak terduga.', target: 20000000, saved: 12500000, monthly: 1000000 },
  { id: 'liburan', name: 'Liburan Keluarga', note: 'Liburan akhir tahun ke pantai sekeluarga.', target: 5000000, saved: 3200000, monthly: 500000 },
  { id: 'motor', name: 'DP Motor Baru', note: 'Ganti motor lama yang sudah sering mogok.', target: 12000000, saved: 4800000, monthly: 800000 },
  { id: 'kuliah', name: 'Dana Pendidikan Anak', note: 'Tabungan jangka panjang untuk kuliah anak.', target: 30000000, saved: 6000000, monthly: 500000 },
];

// Tips hemat — angkanya konsisten dengan data contoh di atas.
export const TIPS = [
  { title: 'Belanja pasar seminggu sekali', category: 'makan', body: 'Belanja mingguan Rp550.000 di pasar lebih murah daripada belanja harian di minimarket. Keluarga Budi menghemat sekitar Rp200.000/bulan dengan cara ini — cukup untuk satu kali iuran les tambahan.' },
  { title: 'Masak di rumah 5 hari seminggu', category: 'makan', body: 'Sekali makan luar untuk 3 orang bisa Rp150.000. Masak di rumah dengan bahan Rp50.000 sudah cukup untuk makan malam sekeluarga. Selisihnya Rp100.000 sekali makan — sebulan bisa jadi Rp400.000.' },
  { title: 'Pisahkan uang begitu gajian', category: 'lainnya', body: 'Begitu gaji masuk, langsung pindahkan Rp2.780.000 ke rekening tabungan terpisah. Sisa di rekening utama itulah yang boleh dipakai. Uang yang tidak terlihat, tidak terpakai.' },
  { title: 'Atur batas ojek online', category: 'transport', body: 'Ojek online keluarga Budi Rp200.000/bulan. Ganti 2 perjalanan pendek seminggu dengan jalan kaki atau motor sendiri, hematnya sekitar Rp80.000/bulan — cukup untuk pulsa HP sekeluarga.' },
  { title: 'Cek langganan yang tidak dipakai', category: 'hiburan', body: 'Dua layanan streaming Rp100.000/bulan. Kalau satu tidak ditonton selama sebulan, berhentikan dulu — bisa diaktifkan lagi kapan saja. Rp50.000/bulan yang dihemat sama dengan satu buku anak.' },
  { title: 'Listrik: matikan yang tidak dipakai', category: 'rumah', body: 'Tagihan listrik Rp350.000/bulan. Mematikan lampu dan mencabut charger yang tidak dipakai biasanya memangkas 5–10% — sekitar Rp20.000–35.000/bulan, tanpa mengubah gaya hidup.' },
];
