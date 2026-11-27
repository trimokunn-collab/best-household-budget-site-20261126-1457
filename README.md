# Kantong Keluarga — Anggaran Rumah Tangga

[![Best household budget site](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/trimokunn-collab/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/trimokunn-collab/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Perencana anggaran rumah tangga berbahasa Indonesia — situs statis yang
berjalan offline di peramban, tanpa permintaan jaringan.

Keluarga contoh "Budi" (ayah + ibu + 1 anak) berpenghasilan Rp8.500.000/bulan.
Situs ini menjawab tiga pertanyaan dalam sekali lihat: berapa masuk dan keluar
bulan ini, kategori mana yang paling boros, dan kapan target tabungan tercapai.

## Halaman

- **Beranda** — ringkasan bulan: pemasukan, pengeluaran, sisa, tingkat tabungan,
  donat kategori, aturan 50/30/20, dan tren 3 bulan.
- **Anggaran** — ubah pemasukan dan anggaran tiap kategori; total terhitung
  ulang langsung; tambah/hapus transaksi.
- **Pengeluaran** — grafik per kategori, filter, cari, dan urutkan transaksi.
- **Tabungan** — 4 target (dana darurat, liburan, DP motor, pendidikan anak)
  dengan progres dan perkiraan bulan tercapai.
- **Tips** — enam kebiasaan hemat dengan angka yang konsisten dengan data.

## Menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

Seluruh data contoh ada di `app/data.js`; edit tersimpan di localStorage
peramban saja. Dibangun untuk [make.fun](https://make.fun/bounty/best-household-budget-site-20261126-1457).
