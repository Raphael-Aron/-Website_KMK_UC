# Website KMK Universitas Ciputra Surabaya

Buka `index.html` di browser. Tidak perlu database atau instalasi. Khusus peringkat poin, buka lewat ekstensi Live Server di VS Code atau website yang sudah online, karena Google menolak permintaan dari file lokal.

| Yang mau diubah | File |
|---|---|
| Info pendaftaran Servinion, kotak doa, kontak, CSV poin | `data/situs.js` |
| Kata sambutan Pembina dan Ketua | `data/sambutan.js` |
| Pengurus dan Servinion | `data/pengurus.js` |
| Program kerja, kalender, dan link dokumentasi | `data/kegiatan.js` |
| Keterangan foto galeri | `data/galeri.js` |
| Jadwal cell group, aturan poin, hadiah | `data/cellgroup.js` |
| Renungan | `data/renungan.js` |
| Profil, visi, misi, santo pelindung | `index.html` |
| Warna, tampilan, animasi | `css/style.css` |
| Cara kerja website | `js/main.js` |

## Memasang foto
- **Pengurus, Servinion, Ketua, Pembina:** simpan foto di `images/pengurus/` dengan nama sesuai daftar di `images/pengurus/NAMA-FILE.txt`. Foto langsung muncul.
- **Galeri:** simpan di `images/galeri/` sebagai `foto-1.jpg`, `foto-2.jpg`, dan seterusnya.
- **Foto samar di belakang kastil:** `images/kmk-bersama.jpg`. Kepekatannya diatur di `css/style.css`, bagian `.bersama`.
- Gunakan format JPG dengan akhiran `.jpg` huruf kecil. Kecilkan dulu, idealnya di bawah 300 KB per foto.
- Tempat yang belum ada fotonya menampilkan inisial atau tulisan "Foto menyusul".

## Info pendaftaran Servinion
Website ini tidak menerima pendaftaran. Saat Servinion dibuka, tulis `servinionBuka: true` di `data/situs.js` untuk menampilkan pengumuman, lalu isi `formServinion` dengan link infonya. Tulis `false` untuk menyembunyikannya lagi.

## Program kerja
Semua proker ada di `data/kegiatan.js`. Kalender, daftar kegiatan, dan proker tiap divisi ikut berubah otomatis dari file ini.

- `bulan`: bulan pelaksanaan. Setelah lewat, proker otomatis bertanda "Sudah lewat".
- Kalau tanggalnya sudah pasti, tambahkan `tanggal: "2027-03-13"`, `jam: "08.00"`, dan `tempat: "..."`.
- `lihat`: link dokumentasi, misalnya postingan Instagram. Kalau kosong, tombol "Lihat kegiatan" memunculkan pop-up bahwa kegiatannya belum bisa dilihat.

## Menyambungkan kotak doa ke Google Form
1. Buat Google Form dengan dua pertanyaan: Doa (Paragraf) dan Nama (Jawaban singkat, tidak wajib).
2. Di Setelan, matikan pengumpulan alamat email dan batas satu tanggapan, supaya orang bisa mengirim tanpa login.
3. Pilih menu titik tiga > Dapatkan link yang sudah diisi, isi kedua kolom, lalu salin linknya. Di dalamnya ada `entry.` dan angka untuk tiap kolom.
4. Isi `data/situs.js`: `formDoa` dengan alamat form yang akhirannya diganti menjadi `/formResponse`, lalu `kolomDoa` dan `kolomNama` dengan `entry.` masing-masing.
5. Coba kirim satu doa dan pastikan masuk ke Google Form.

Batasi siapa yang bisa membuka jawabannya, karena isi doa sering pribadi.

## Poin cell group
Poin dibaca dari tab `Rekap` di Google Sheets "Poin Cell Group KMK UC" lewat `csvPoin` di `data/situs.js`.

Setelah pertemuan, centang yang hadir di tab `Absen Manual`. Website mengikuti dalam beberapa menit. Tab `Rekap` bisa dibuka siapa saja, jadi jangan menambahkan NIM atau nomor HP di sana.

## Menghapus tanda "contoh"
Setelah datanya asli, ubah `..._CONTOH = true` menjadi `false` di file data. Untuk sambutan, hapus `contoh: true` di `data/sambutan.js`. Tanda contoh pada visi misi dan uraian divisi dihapus langsung di `index.html`.
