// Aturan dan hadiah masih contoh.
window.CELLGROUP_CONTOH = true;  // ubah ke false kalau datanya sudah asli
// JADWAL CELL GROUP, urut dari yang paling lama. Nomornya (Cell Group 1, 2, 3, ...) terisi otomatis.
// Setelah tanggalnya lewat, jadwal otomatis pindah ke daftar "Cell group sebelumnya".
// Format tanggal: TAHUN-BULAN-HARI. Bagian yang kosong tampil sebagai "Menyusul" atau "Belum diisi".
window.JADWAL_CG = [
  { tema: "The Little Way", tanggal: "2026-09-25", jam: "17.00 - 18.30", tempat: "" },
  { tema: "Please Tell Me Who You Are", tanggal: "2026-10-30", jam: "17.00 - 18.30", tempat: "" },
  { tema: "Tilma of Guadalupe", tanggal: "2026-12-18", jam: "17.15 - 19.00", tempat: "" },
  { tema: "", tanggal: "2027-01-29", jam: "", tempat: "" }
];
// Poin individu. Poin kelompok dijumlahkan otomatis dari sini.
window.POIN = [
  { nama: "Anggota 1", kelompok: "BPH", poin: 45 },
  { nama: "Anggota 2", kelompok: "BPH", poin: 30 },
  { nama: "Anggota 3", kelompok: "Event & Community Development", poin: 60 },
  { nama: "Anggota 4", kelompok: "Event & Community Development", poin: 55 },
  { nama: "Anggota 5", kelompok: "Event & Community Development", poin: 40 },
  { nama: "Anggota 6", kelompok: "Liturgi", poin: 50 },
  { nama: "Anggota 7", kelompok: "Liturgi", poin: 35 },
  { nama: "Anggota 8", kelompok: "Praise & Worship", poin: 55 },
  { nama: "Anggota 9", kelompok: "Praise & Worship", poin: 45 },
  { nama: "Anggota 10", kelompok: "Inventory", poin: 40 },
  { nama: "Anggota 11", kelompok: "Inventory", poin: 35 },
  { nama: "Anggota 12", kelompok: "Publication, Documentation & Design", poin: 50 },
  { nama: "Anggota 13", kelompok: "Publication, Documentation & Design", poin: 30 }
];
window.ATURAN = [
  { aksi: "Hadir di cell group", poin: 10 },
  { aksi: "Memimpin sharing atau pujian", poin: 10 },
  { aksi: "Hadir 4 kali berturut-turut", poin: 20 }
];
window.HADIAH = "Kelompok dengan poin tertinggi di akhir semester mendapat makan bersama.";
