// PROGRAM KERJA KMK 2026/2027
// divisi : bph, event, liturgi, pw, inventory, pdd
// waktu  : tulisan yang tampil di website
// bulan  : daftar bulan pelaksanaan (TAHUN-BULAN). Menentukan urutan, kalender, dan tanda "Sudah lewat".
// rutin  : true untuk kegiatan yang berulang sepanjang periode
// lihat  : link dokumentasi atau postingan kegiatan. Kalau kosong, tombol "Lihat kegiatan" memunculkan pop-up
// Boleh ditambah kalau sudah pasti: tanggal: "2027-03-13", jam: "08.00", tempat: "..."
window.PERIODE = { nama: "2026/2027", mulai: "2026-08", selesai: "2027-06" };
window.PROKER = [
  { nama: "Mingguan KMK", jenis: "Rutin", rutin: true, divisi: ["event", "pdd", "inventory", "pw"],
    waktu: "September - Desember 2026 dan Februari - Mei 2027",
    info: "Pertemuan mingguan berisi pembinaan iman, pengembangan diri, kebersamaan, dan penguatan relasi antaranggota.", lihat: "" },
  { nama: "Misa Jumat Pertama", jenis: "Rutin", rutin: true, divisi: ["liturgi", "pw", "pdd", "inventory"],
    waktu: "Jumat pertama setiap bulan, kecuali tanggal merah dan liburan",
    info: "Perayaan Misa Jumat Pertama sebagai sarana penguatan iman dan devosi kepada Hati Kudus Yesus.", lihat: "" },
  { nama: "Cell Group Pengurus", jenis: "Rutin", rutin: true, divisi: ["event"],
    waktu: "Sebulan sekali, kecuali liburan",
    info: "Pembinaan dan persekutuan rutin bagi pengurus sebagai wadah berbagi, refleksi iman, dan mempererat relasi.", lihat: "" },
  { nama: "Ormawa Fest", jenis: "Rutin", divisi: ["event", "inventory"], waktu: "Agustus 2026", bulan: ["2026-08"],
    info: "Promosi dan pengenalan UKM KMK kepada mahasiswa baru yang ingin bergabung.", lihat: "" },
  { nama: "Welcoming Party", jenis: "Rutin", divisi: ["event", "pdd", "inventory", "pw"], waktu: "September 2026", bulan: ["2026-09"],
    info: "Penyambutan awal periode untuk membangun keakraban dan memperkenalkan organisasi kepada anggota.", lihat: "" },
  { nama: "Misa Awal/Akhir Periode", jenis: "Rutin", divisi: ["liturgi", "pw", "pdd", "inventory"], waktu: "September 2026 dan Juni 2027", bulan: ["2026-09", "2027-06"],
    info: "Perayaan Ekaristi sebagai ucapan syukur dan permohonan penyertaan Tuhan dalam mengawali dan mengakhiri periode.", lihat: "" },
  { nama: "Doa Rosario", jenis: "Rutin", divisi: ["liturgi"], waktu: "Oktober 2026 dan Mei 2027", bulan: ["2026-10", "2027-05"],
    info: "Doa Rosario bersama yang disisipkan dalam Mingguan KMK.", lihat: "" },
  { nama: "Flash Workshop", jenis: "Tambahan", divisi: ["event", "pdd", "inventory"], waktu: "Oktober 2026 dan April 2027", bulan: ["2026-10", "2027-04"],
    info: "Workshop kreatif bertema Katolik dalam rangkaian Mingguan KMK, seperti membuat rosario dan menghias telur Paskah.", lihat: "" },
  { nama: "KMK's Sport Day", jenis: "Tambahan", rutin: true, divisi: ["event"], waktu: "Sekali setiap semester",
    info: "Olahraga bersama untuk membangun relasi dan mempererat keakraban antaranggota.", lihat: "" },
  { nama: "Youth Catholic Revival", jenis: "Eksternal", divisi: ["event"], waktu: "Mei 2027", bulan: ["2027-05"],
    info: "Pendalaman iman melalui doa, pujian, dan pengalaman pembaruan dalam Roh Kudus.", lihat: "" },
  { nama: "Baksos & Ziarah KMK", jenis: "Eksternal", divisi: ["event", "liturgi"], waktu: "Maret 2027", bulan: ["2027-03"],
    info: "Bakti sosial dan ziarah Masa Prapaskah sebagai sarana refleksi, pertobatan, dan kepedulian terhadap sesama.", lihat: "" },
  { nama: "Studi Banding", jenis: "Eksternal", divisi: ["bph"], waktu: "Oktober 2026", bulan: ["2026-10"],
    info: "Bertukar informasi dan pengalaman dengan Keluarga Mahasiswa Katolik dari universitas lain.", lihat: "" },
  // sampai: hari terakhir tampil sebagai kegiatan terdekat
  { nama: "Christmas Market x PMK", jenis: "Internal", divisi: ["event", "inventory"], waktu: "Desember 2026", bulan: ["2026-12"], sampai: "2026-12-25",
    info: "Pasar Natal di lingkungan UC dengan barang bertema Natal, games, dan kegiatan untuk mengenal makna Natal.", lihat: "" },
  { nama: "Seminar Emotional Intelligence", jenis: "Internal", divisi: ["bph", "event"], waktu: "Februari 2027", bulan: ["2027-02"],
    info: "Seminar career center tentang kecerdasan emosional.", lihat: "" },
  { nama: "Lentera Digital", jenis: "Media Sosial", rutin: true, divisi: ["pdd", "event"], waktu: "Sepanjang periode",
    info: "Konten edukatif tentang ajaran, nilai, dan kehidupan iman Katolik di media sosial KMK.", lihat: "" },
  { nama: "Veritas Christi", jenis: "Media Sosial", divisi: ["event", "pdd", "liturgi"], waktu: "September - Oktober 2026", bulan: ["2026-09", "2026-10"],
    info: "Kompetisi terbuka bertema Katolik untuk mendorong kreativitas dan evangelisasi digital. Karya terbaik dipublikasikan di media sosial KMK.", lihat: "" },
  { nama: "Servinion", jenis: "Regenerasi", divisi: ["bph"], waktu: "September 2026", bulan: ["2026-09"],
    info: "Volunteer KMK bagi mahasiswa baru yang ingin belajar melayani.", lihat: "" },
  { nama: "Ignite", jenis: "Regenerasi", divisi: ["bph"], waktu: "Juni 2027", bulan: ["2027-06"],
    info: "Pembekalan pengurus KMK periode 2027/2028.", lihat: "" },
  { nama: "PPK Ormawa", jenis: "Pengabdian", divisi: ["bph", "event", "inventory", "liturgi", "pw", "pdd"], waktu: "Jadwal menyusul",
    info: "Pemberdayaan masyarakat melalui program kerja organisasi mahasiswa sebagai bentuk pengabdian dan kontribusi sosial.", lihat: "" }
];
