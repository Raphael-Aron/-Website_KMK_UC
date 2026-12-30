// DATA PENGURUS
// FOTO OTOMATIS: cukup simpan foto di images/pengurus/ dengan nama lengkap,
// huruf kecil, spasi jadi tanda hubung. Contoh: raphael-aron-hadisaputro.jpg
// Daftar semua nama file ada di images/pengurus/NAMA-FILE.txt
// Kalau nama filenya lain, isi sendiri: foto: "images/pengurus/namalain.png"
// jurusan: tampil di pop-up saat foto dipencet. Kalau kosong, barisnya disembunyikan.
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
  { nama: "Sylvia Ongkowidjojo", jurusan: "IBM-RC", jabatan: "Ketua", foto: "" },
  { nama: "Stefany Xanthia", jurusan: "IBM-RC", jabatan: "Wakil Ketua", foto: "" },
  { nama: "Hans Amadeus Surya", jurusan: "ISB", jabatan: "Sekretaris dan Bendahara", foto: "" },
  { nama: "Maria Veneranda Tiara Sina", jurusan: "MED-RC", jabatan: "Wakil Sekretaris", servinion: true, foto: "" },

  { nama: "Musario Mulyo Prayogo", jurusan: "HTEB", jabatan: "Koordinator", divisi: "event", foto: "" },
  { nama: "Petra B. Lemos", jurusan: "DEM", jabatan: "Anggota", divisi: "event", foto: "" },
  { nama: "Eduardus Evan Hartanto", jurusan: "IBM-RC", jabatan: "Anggota", divisi: "event", foto: "" },
  { nama: "Monica Prizcilia Lie", jurusan: "MED-RC", jabatan: "Anggota", divisi: "event", foto: "" },
  { nama: "Electra Brithania Stevani Emmanuern Thio", jurusan: "IBM-RC", jabatan: "Anggota", divisi: "event", foto: "" },
  { nama: "Christian Reynaldo T.", jurusan: "ISB", jabatan: "Anggota", divisi: "event", foto: "" },
  { nama: "Maria Larasati Puteri Susetya", jurusan: "PSY", jabatan: "Anggota", divisi: "event", foto: "" },
  { nama: "Bryan Widjaja", jurusan: "IMT", jabatan: "Anggota", divisi: "event", foto: "" },
  { nama: "Leonard Frank Hamdani", jurusan: "ISB", jabatan: "Anggota", divisi: "event", servinion: true, foto: "" },
  { nama: "Gabriella Reina Honggono", jurusan: "VCD", jabatan: "Anggota", divisi: "event", servinion: true, foto: "" },
  { nama: "Christian Agustine", jurusan: "IBM-RC", jabatan: "Anggota", divisi: "event", servinion: true, foto: "" },
  { nama: "Keizya Aprilia Deu Bay", jurusan: "DEM", jabatan: "Anggota", divisi: "event", servinion: true, foto: "" },
  { nama: "Allesandra Marchela Bani", jurusan: "MED-RC", jabatan: "Anggota", divisi: "event", servinion: true, foto: "" },
  { nama: "Andy Riadi Wijaya", jurusan: "IBM-RC", jabatan: "Anggota", divisi: "event", servinion: true, foto: "" },

  { nama: "Alsha Janiya Pratama", jurusan: "IBM-RC", jabatan: "Koordinator", divisi: "liturgi", foto: "" },
  { nama: "Aurellya Cantika Fransisca Blaine", jurusan: "IBM-RC", jabatan: "Anggota", divisi: "liturgi", foto: "" },
  { nama: "Gisele Laurencia Arifianto", jurusan: "IBM-RC", jabatan: "Anggota", divisi: "liturgi", servinion: true, foto: "" },
  { nama: "Helena Lekang", jurusan: "MED-RC", jabatan: "Anggota", divisi: "liturgi", servinion: true, foto: "" },
  { nama: "Alexandra Justina Caesar", jurusan: "MED-RC", jabatan: "Anggota", divisi: "liturgi", servinion: true, foto: "" },

  { nama: "Raphael Aron Hadisaputro", jurusan: "ISB", jabatan: "Koordinator", divisi: "pw", foto: "" },
  { nama: "Elysia Callysta Hasan", jurusan: "COM", jabatan: "Anggota", divisi: "pw", foto: "" },
  { nama: "Geneveive Georgia Alexandya", jurusan: "IBM-RC", jabatan: "Anggota", divisi: "pw", foto: "" },
  { nama: "Jennifer Daisy Putra", jurusan: "CBz", jabatan: "Anggota", divisi: "pw", servinion: true, foto: "" },
  { nama: "Joshiah Hanjaya", jurusan: "IBM-IC", jabatan: "Anggota", divisi: "pw", servinion: true, foto: "" },
  { nama: "Stephanie Soenaryo", jurusan: "IBM-IC", jabatan: "Anggota", divisi: "pw", servinion: true, foto: "" },
  { nama: "Megumi Lynnlee", jurusan: "HTEB", jabatan: "Anggota", divisi: "pw", servinion: true, foto: "" },

  { nama: "Felicia Charity", jurusan: "IBM-RC", jabatan: "Koordinator", divisi: "inventory", foto: "" },
  { nama: "Nicholas Anderson", jurusan: "ARS", jabatan: "Anggota", divisi: "inventory", foto: "" },
  { nama: "Tjok Istri Citra Saraswati", jurusan: "IBM-RC", jabatan: "Anggota", divisi: "inventory", foto: "" },
  { nama: "Kenneth Nathanael Limas", jurusan: "IBM-RC", jabatan: "Anggota", divisi: "inventory", foto: "" },
  { nama: "Vania Setiadi", jurusan: "ACC", jabatan: "Anggota", divisi: "inventory", foto: "" },
  { nama: "Gabriella Gisel Soekaelan", jurusan: "PSY", jabatan: "Anggota", divisi: "inventory", servinion: true, foto: "" },
  { nama: "Sean Matthew Hardjosoemarto", jurusan: "ISB", jabatan: "Anggota", divisi: "inventory", servinion: true, foto: "" },
  { nama: "Yohanes Samuel William Adisetya", jurusan: "IMT", jabatan: "Anggota", divisi: "inventory", servinion: true, foto: "" },

  { nama: "Alfonsus Rieki Deo Janitra", jurusan: "IBM-RC", jabatan: "Koordinator", divisi: "pdd", foto: "" },
  { nama: "Felicia Kelly Cheung", jurusan: "HTEB", jabatan: "Anggota", divisi: "pdd", foto: "" },
  { nama: "Michelle Jocelyn Effendy", jurusan: "VCD", jabatan: "Anggota", divisi: "pdd", foto: "" },
  { nama: "Alexander Richie", jurusan: "VCD", jabatan: "Anggota", divisi: "pdd", foto: "" },
  { nama: "Mischa Boediono", jurusan: "CBz", jabatan: "Anggota", divisi: "pdd", servinion: true, foto: "" }
];
