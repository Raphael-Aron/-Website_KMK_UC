// DATA PENGURUS
// FOTO OTOMATIS: cukup simpan foto di images/pengurus/ dengan nama lengkap,
// huruf kecil, spasi jadi tanda hubung. Contoh: raphael-aron-hadisaputro.jpg
// Daftar semua nama file ada di images/pengurus/NAMA-FILE.txt
// Kalau nama filenya lain, isi sendiri: foto: "images/pengurus/namalain.png"
// servinion: true = pengurus magang (mahasiswa baru)
window.DIVISI = [
  { id: "event",     nama: "Event & Community Development",
    tugas: "Merancang acara, mengatur jalannya kegiatan, dan menjaga kebersamaan antaranggota." },
  { id: "liturgi",   nama: "Liturgi",
    tugas: "Menyiapkan misa dan ibadat: tata perayaan, bacaan, dan petugasnya." },
  { id: "pw",        nama: "Praise & Worship",
    tugas: "Memimpin pujian lewat musik dan suara dalam ibadat maupun persekutuan." },
  { id: "inventory", nama: "Inventory",
    tugas: "Mendata, merawat, dan menyiapkan perlengkapan setiap kegiatan." },
  { id: "pdd",       nama: "Publication, Documentation & Design",
    tugas: "Membuat desain, mengabadikan kegiatan, dan mengelola media sosial." }
];
window.PENGURUS = [
  { nama: "Sylvia Ongkowidjojo", jabatan: "Ketua", foto: "" },
  { nama: "Stefany Xanthia", jabatan: "Wakil Ketua", foto: "" },
  { nama: "Hans Amadeus Surya", jabatan: "Sekretaris dan Bendahara", foto: "" },
  { nama: "Maria Veneranda Tiara Sina", jabatan: "Wakil Sekretaris", servinion: true, foto: "" },

  { nama: "Musario Mulyo Prayogo", jabatan: "Koordinator", divisi: "event", foto: "" },
  { nama: "Petra B. Lemos", jabatan: "Anggota", divisi: "event", foto: "" },
  { nama: "Eduardus Evan Hartanto", jabatan: "Anggota", divisi: "event", foto: "" },
  { nama: "Monica Prizcilia Lie", jabatan: "Anggota", divisi: "event", foto: "" },
  { nama: "Electra Brithania Stevani Emmanuern Thio", jabatan: "Anggota", divisi: "event", foto: "" },
  { nama: "Christian Reynaldo T.", jabatan: "Anggota", divisi: "event", foto: "" },
  { nama: "Maria Larasati Puteri Susetya", jabatan: "Anggota", divisi: "event", foto: "" },
  { nama: "Bryan Widjaja", jabatan: "Anggota", divisi: "event", foto: "" },
  { nama: "Leonard Frank Hamdani", jabatan: "Anggota", divisi: "event", servinion: true, foto: "" },
  { nama: "Gabriella Reina Honggono", jabatan: "Anggota", divisi: "event", servinion: true, foto: "" },
  { nama: "Christian Agustine", jabatan: "Anggota", divisi: "event", servinion: true, foto: "" },
  { nama: "Keizya Aprilia Deu Bay", jabatan: "Anggota", divisi: "event", servinion: true, foto: "" },
  { nama: "Allesandra Marchela Bani", jabatan: "Anggota", divisi: "event", servinion: true, foto: "" },
  { nama: "Andy Riadi Wijaya", jabatan: "Anggota", divisi: "event", servinion: true, foto: "" },

  { nama: "Alsha Janiya Pratama", jabatan: "Koordinator", divisi: "liturgi", foto: "" },
  { nama: "Aurellya Cantika Fransisca Blaine", jabatan: "Anggota", divisi: "liturgi", foto: "" },
  { nama: "Gisele Laurencia Arifianto", jabatan: "Anggota", divisi: "liturgi", servinion: true, foto: "" },
  { nama: "Helena Lekang", jabatan: "Anggota", divisi: "liturgi", servinion: true, foto: "" },
  { nama: "Alexandra Justina Caesar", jabatan: "Anggota", divisi: "liturgi", servinion: true, foto: "" },

  { nama: "Raphael Aron Hadisaputro", jabatan: "Koordinator", divisi: "pw", foto: "" },
  { nama: "Elysia Callysta Hasan", jabatan: "Anggota", divisi: "pw", foto: "" },
  { nama: "Geneveive Georgia Alexandya", jabatan: "Anggota", divisi: "pw", foto: "" },
  { nama: "Jennifer Daisy Putra", jabatan: "Anggota", divisi: "pw", servinion: true, foto: "" },
  { nama: "Joshiah Hanjaya", jabatan: "Anggota", divisi: "pw", servinion: true, foto: "" },
  { nama: "Stephanie Soenaryo", jabatan: "Anggota", divisi: "pw", servinion: true, foto: "" },
  { nama: "Megumi Lynnlee", jabatan: "Anggota", divisi: "pw", servinion: true, foto: "" },

  { nama: "Felicia Charity", jabatan: "Koordinator", divisi: "inventory", foto: "" },
  { nama: "Nicholas Anderson", jabatan: "Anggota", divisi: "inventory", foto: "" },
  { nama: "Tjok Istri Citra Saraswati", jabatan: "Anggota", divisi: "inventory", foto: "" },
  { nama: "Kenneth Nathanael Limas", jabatan: "Anggota", divisi: "inventory", foto: "" },
  { nama: "Vania Setiadi", jabatan: "Anggota", divisi: "inventory", foto: "" },
  { nama: "Gabriella Gisel Soekaelan", jabatan: "Anggota", divisi: "inventory", servinion: true, foto: "" },
  { nama: "Sean Matthew Hardjosoemarto", jabatan: "Anggota", divisi: "inventory", servinion: true, foto: "" },
  { nama: "Yohanes Samuel William Adisetya", jabatan: "Anggota", divisi: "inventory", servinion: true, foto: "" },

  { nama: "Alfonsus Rieki Deo Janitra", jabatan: "Koordinator", divisi: "pdd", foto: "" },
  { nama: "Felicia Kelly Cheung", jabatan: "Anggota", divisi: "pdd", foto: "" },
  { nama: "Michelle Jocelyn Effendy", jabatan: "Anggota", divisi: "pdd", foto: "" },
  { nama: "Alexander Richie", jabatan: "Anggota", divisi: "pdd", foto: "" },
  { nama: "Mischa Boediono", jabatan: "Anggota", divisi: "pdd", servinion: true, foto: "" }
];
