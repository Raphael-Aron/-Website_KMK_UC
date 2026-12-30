{
const $ = id => document.getElementById(id);
const semua = s => [...document.querySelectorAll(s)];
// Ubah karakter khusus supaya isi data tidak terbaca sebagai HTML
const aman = t => String(t ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S = window.SITUS;
const gerak = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const linkIG = 'https://www.instagram.com/' + S.instagram + '/';

/* ---------- Pindah halaman lewat #alamat ---------- */
const halaman = semua('.hal');
function tampil() {
  const tujuan = $(location.hash.slice(1)) || $('beranda');
  const hal = tujuan.closest('.hal') || $('beranda');
  halaman.forEach(h => h.hidden = h !== hal);
  semua('.menu a').forEach(a => a.getAttribute('href') === '#' + hal.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  tutupMenu();
  cariFoto(hal);
  const k = $('kalender'), ini = k.querySelector('.kini'); if (ini && hal.id === 'kegiatan') k.scrollLeft = ini.offsetLeft - k.offsetLeft;
  if (tujuan === hal) scrollTo({ top: 0, behavior: 'instant' });
  else tujuan.scrollIntoView({ behavior: 'instant' });
}
function tutupMenu() { $('menu').classList.remove('lihat'); $('tombol-menu').setAttribute('aria-expanded', 'false'); }
$('tombol-menu').onclick = () => $('tombol-menu').setAttribute('aria-expanded', $('menu').classList.toggle('lihat'));
addEventListener('hashchange', tampil);

/* ---------- Tautan kontak dan formulir ---------- */
semua('[data-ig]').forEach(a => { a.href = linkIG; a.target = '_blank'; a.rel = 'noopener'; if ('teks' in a.dataset) a.textContent = '@' + S.instagram; });
semua('[data-email]').forEach(a => { a.href = 'mailto:' + S.email; if ('teks' in a.dataset) a.textContent = S.email; });
semua('[data-contoh]').forEach(e => e.hidden = !window[e.dataset.contoh + '_CONTOH']);

/* ---------- Foto otomatis: inisial tampil dulu, diganti begitu fotonya ditemukan ---------- */
const slug = n => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sudahDicari = new WeakSet();
function cariFoto(wadah) {
  wadah.querySelectorAll('[data-foto]').forEach(e => {
    if (sudahDicari.has(e)) return;
    sudahDicari.add(e);
    const i = new Image();
    i.decoding = 'async';
    i.onload = async () => {
      try { await i.decode(); } catch (err) { /* tetap ditampilkan */ }
      i.alt = e.dataset.alt || '';
      if (e.closest('.bingkai')) e.append(i); else e.replaceChildren(i);
      e.classList.add('ada-foto');
      if (e.matches('button')) e.disabled = false;
    };
    i.src = e.dataset.foto;
  });
}

/* ---------- Pohon pengurus ---------- */
const inisial = n => { const k = n.replace(/\b\w\.(?=\s|$)/g, '').trim().split(/\s+/); return (k[0][0] + (k.length > 1 ? k[k.length - 1][0] : '')).toUpperCase(); };
const bingkai = (nama, foto) => `<div class="bingkai"><div data-foto="${aman(foto || 'images/pengurus/' + slug(nama) + '.jpg')}" data-alt="Foto ${aman(nama)}"><span aria-hidden="true">${inisial(nama)}</span></div></div>`;
const orang = (p, ket, buka) => `<div class="orang">${buka ? `<button type="button" class="pencet" data-orang="${PENGURUS.indexOf(p)}" aria-label="Lihat profil ${aman(p.nama)}">${bingkai(p.nama, p.foto)}</button>` : bingkai(p.nama, p.foto)}<div><b>${aman(p.nama)}</b>${ket ? `<span>${aman(ket)}</span>` : ''}</div></div>`;
const tetap = PENGURUS.filter(p => !p.servinion), magang = PENGURUS.filter(p => p.servinion);
$('ket-pengurus').textContent = `Periode ${PERIODE.nama}: ${tetap.length} pengurus tetap dan ${magang.length} Servinion, terbagi dalam pengurus inti dan ${DIVISI.length} divisi.`;
$('inti').innerHTML = tetap.filter(p => !p.divisi).map(p => orang(p, p.jabatan, true) + '<div class="tali"></div>').join('');
$('cabang').innerHTML = DIVISI.map(d => {
  const isi = tetap.filter(p => p.divisi === d.id), ko = isi.filter(p => p.jabatan === 'Koordinator'), ang = isi.filter(p => p.jabatan !== 'Koordinator');
  return `<section class="divisi"><h3>${aman(d.nama)}</h3>${ko.map(p => orang(p, 'Koordinator', true)).join('')}<ul class="anak">${ang.map(p => `<li>${orang(p, '', true)}</li>`).join('')}</ul></section>`;
}).join('');
$('kelompok-servinion').innerHTML = [{ nama: 'Pengurus inti' }, ...DIVISI].map(d => {
  const isi = magang.filter(p => p.divisi === d.id);
  return isi.length ? `<section class="regu"><div><h3>${aman(d.nama)}</h3><p>${isi.length} orang</p></div><div class="servinion">${isi.map(p => orang(p, p.divisi ? '' : p.jabatan, true)).join('')}</div></section>` : '';
}).join('');

/* ---------- Pop-up profil: foto berputar dari tempatnya ke tengah layar ---------- */
const profil = $('profil'), putar = $('putar');
let asalFoto = null, menutup = false;
const diam = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const dariKecil = () => {
  const a = asalFoto.getBoundingClientRect(), b = putar.getBoundingClientRect();
  return `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width})`;
};
function bukaProfil(tombol) {
  const p = PENGURUS[tombol.dataset.orang], d = DIVISI.find(x => x.id === p.divisi);
  asalFoto = tombol.querySelector('.bingkai');
  $('muka').replaceChildren(asalFoto.cloneNode(true));
  $('nama-profil').textContent = p.nama;
  $('jabatan-profil').textContent = p.jabatan + (d ? ' ' + d.nama : '');
  $('jurusan-profil').textContent = p.jurusan ? 'Jurusan ' + p.jurusan : ''; $('jurusan-profil').hidden = !p.jurusan;
  $('magang-profil').hidden = !p.servinion;
  menutup = false; profil.showModal(); document.documentElement.classList.add('terkunci');
  if (diam()) return;
  const awal = dariKecil();
  asalFoto.style.visibility = 'hidden';
  profil.animate({ opacity: [0, 1] }, { duration: 300, easing: 'ease-out' });
  putar.animate({ transform: [awal + ' rotateY(-360deg)', 'translate(0,0) scale(1.06) rotateY(0deg)', 'none'], offset: [0, .8, 1] }, { duration: 850, easing: 'cubic-bezier(.3,.7,.3,1)' });
  $('data-profil').animate({ opacity: [0, 1], transform: ['translateY(18px)', 'none'] }, { duration: 350, delay: 550, fill: 'backwards', easing: 'ease-out' });
}
async function tutupProfil() {
  if (menutup || !profil.open) return;
  menutup = true;
  if (!diam()) {
    const o = { duration: 480, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' };
    const g = [putar.animate({ transform: ['none', dariKecil() + ' rotateY(-360deg)'] }, o),
      $('data-profil').animate({ opacity: [1, 0] }, { duration: 160, fill: 'forwards' }),
      profil.animate({ backgroundColor: ['#1d0a0ab8', '#1d0a0a00'], backdropFilter: ['blur(14px)', 'blur(0px)'] }, o)];
    await Promise.allSettled(g.map(x => x.finished));
    asalFoto.style.visibility = ''; profil.close(); g.forEach(x => x.cancel());
  } else profil.close();
}
document.addEventListener('click', e => { const b = e.target.closest('.pencet'); if (b) bukaProfil(b); });
profil.addEventListener('click', tutupProfil);
profil.addEventListener('cancel', e => { e.preventDefault(); tutupProfil(); });
profil.addEventListener('close', () => { document.documentElement.classList.remove('terkunci'); if (asalFoto) asalFoto.style.visibility = ''; });

/* ---------- Kata sambutan ---------- */
$('isi-sambutan').innerHTML = SAMBUTAN.map(s => `<article class="sambut">${bingkai(s.nama, s.foto)}<blockquote>${s.isi.map(p => `<p>${aman(p)}</p>`).join('')}<footer><b>${aman(s.nama)}</b>${aman(s.jabatan)}</footer>${s.contoh ? '<p class="contoh">Nama dan kata sambutan contoh.</p>' : ''}</blockquote></article>`).join('');

/* ---------- Program kerja ---------- */
const fmt = (d, o) => d.toLocaleDateString('id-ID', o);
const tgl = t => { const [y, m, d] = t.split('-').map(Number); return new Date(y, m - 1, d || 1); };
const kini = new Date(), duaAngka = n => String(n).padStart(2, '0');
const bulanIni = kini.getFullYear() + '-' + duaAngka(kini.getMonth() + 1), hariIni = bulanIni + '-' + duaAngka(kini.getDate());
// Bulan pelaksanaan berikutnya, atau undefined kalau semuanya sudah lewat
const berikut = p => p.tanggal ? (p.tanggal >= hariIni ? p.tanggal : undefined) : p.sampai && p.sampai < hariIni ? undefined : (p.bulan || []).find(b => b >= bulanIni);
const lewat = p => !p.rutin && !!(p.tanggal || p.bulan) && !berikut(p);
const namaDivisi = id => id === 'bph' ? 'BPH' : (DIVISI.find(d => d.id === id) || { nama: id }).nama;
const tombolLihat = p => p.lihat ? `<a class="tombol" href="${aman(p.lihat)}" target="_blank" rel="noopener">Lihat kegiatan</a>` : `<button class="tombol" data-belum="${aman(p.nama)}">Lihat kegiatan</button>`;
function lencana(p) {
  if (p.tanggal) { const d = tgl(p.tanggal); return `<b>${d.getDate()}</b>${fmt(d, { month: 'short' })} ${d.getFullYear()}`; }
  const b = berikut(p) || (p.bulan || []).at(-1);
  if (p.rutin || !b) return `<b class="kata">${p.rutin ? 'Rutin' : 'Segera'}</b>`;
  return `<b>${fmt(tgl(b), { month: 'short' })}</b>${b.slice(0, 4)}`;
}
const kartu = p => `<article class="${lewat(p) ? 'lewat' : ''}"><div class="tgl">${lencana(p)}</div><div><h3>${aman(p.nama)}</h3><p class="ket">${p.tanggal ? fmt(tgl(p.tanggal), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : aman(p.waktu)}${p.jam ? ', ' + aman(p.jam) + ' WIB' : ''}${p.tempat ? ' · ' + aman(p.tempat) : ''}</p><p>${aman(p.info)}</p><p class="oleh">${p.divisi.length === DIVISI.length + 1 ? 'Semua divisi' : p.divisi.map(d => aman(namaDivisi(d))).join(' · ')}</p></div><div class="aksi">${lewat(p) ? '<span class="tanda">Sudah lewat</span>' : ''}${tombolLihat(p)}</div></article>`;
const isiAcara = (id, l) => $(id).innerHTML = l.length ? l.map(kartu).join('') : '<p>Belum ada jadwal baru. Pantau Instagram KMK untuk kabar berikutnya.</p>';
// Urutan: yang terdekat, lalu yang rutin, lalu yang belum terjadwal, terakhir yang sudah lewat
const kunci = p => lewat(p) ? '9' + (p.tanggal || p.bulan[0]) : p.rutin ? '7' : berikut(p) ? '1' + berikut(p) : '8';
const urut = [...PROKER].sort((a, b) => kunci(a).localeCompare(kunci(b)));
isiAcara('acara-beranda', urut.filter(p => !p.rutin && berikut(p)).slice(0, 3));
let pilih = 'Semua';
function saring() {
  $('saring').innerHTML = ['Semua', ...new Set(PROKER.map(p => p.jenis))].map(x => `<button aria-pressed="${x === pilih}" data-j="${aman(x)}">${aman(x)}</button>`).join('');
  isiAcara('acara-semua', urut.filter(p => pilih === 'Semua' || p.jenis === pilih));
}
$('saring').onclick = e => { const b = e.target.closest('button'); if (b) { pilih = b.dataset.j; saring(); semua('#saring button').find(x => x.dataset.j === pilih).focus(); } };
saring();
// Pop-up untuk kegiatan yang belum punya link di data/kegiatan.js
document.addEventListener('click', e => {
  const b = e.target.closest('[data-belum]');
  if (!b) return;
  $('teks-belum').textContent = `Dokumentasi ${b.dataset.belum} belum tersedia. Pantau Instagram KMK untuk kabar terbarunya.`;
  $('belum-ada').showModal();
});
$('tutup-belum').onclick = () => $('belum-ada').close();
$('belum-ada').onclick = e => { if (e.target === $('belum-ada')) $('belum-ada').close(); };
// Kalender per bulan
$('ket-rutin').textContent = 'Berjalan rutin: ' + PROKER.filter(p => p.rutin).map(p => p.nama).join(', ') + '.';
{
  const kotak = [];
  for (let d = tgl(PERIODE.mulai); d <= tgl(PERIODE.selesai); d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) {
    const k = d.getFullYear() + '-' + duaAngka(d.getMonth() + 1), isi = PROKER.filter(p => p.tanggal ? p.tanggal.startsWith(k) : (p.bulan || []).includes(k));
    kotak.push(`<section class="${k === bulanIni ? 'kini' : k < bulanIni ? 'lalu' : ''}"><h3>${fmt(d, { month: 'long' })}<small>${d.getFullYear()}${k === bulanIni ? ' · bulan ini' : ''}</small></h3>${isi.length ? `<ul>${isi.map(p => `<li>${aman(p.nama)}</li>`).join('')}</ul>` : '<p>Kegiatan rutin</p>'}</section>`);
  }
  $('kalender').innerHTML = kotak.join('');
}
// Proker tiap divisi di halaman Pelayanan
$('layanan').innerHTML = DIVISI.map(d => `<article><div><h3>${aman(d.nama)}</h3>${PENGURUS.filter(p => p.divisi === d.id && p.jabatan === 'Koordinator').map(p => orang(p, 'Koordinator')).join('')}</div><div><p>${aman(d.tugas)}</p><ul class="label">${PROKER.filter(p => p.divisi.includes(d.id)).map(p => `<li>${aman(p.nama)}</li>`).join('')}</ul></div></article>`).join('');

/* ---------- Info pendaftaran Servinion: hanya tampil kalau servinionBuka = true ---------- */
$('umumkan').hidden = !S.servinionBuka;
$('status-servinion').hidden = !S.servinionBuka;
$('status-servinion').innerHTML = `<h3>Pendaftaran Servinion sedang dibuka</h3><p>Info dan cara mendaftarnya ada di luar website ini.</p><a class="tombol emas" href="${aman(S.formServinion || linkIG)}" target="_blank" rel="noopener">Lihat info pendaftaran</a>`;

/* ---------- Galeri foto ---------- */
const kotakFoto = (g, i, tag) => `<figure><${tag} class="foto w${i % 4}" ${tag === 'button' ? `disabled data-ke="${i}" aria-label="Perbesar foto ${aman(g.teks)}"` : ''} data-foto="${aman(g.foto)}" data-alt="${aman(g.teks)}"><svg viewBox="0 0 60 72" aria-hidden="true"><use href="#perisai"/></svg><span>Foto menyusul</span></${tag}><figcaption>${aman(g.teks)}</figcaption></figure>`;
$('isi-galeri').innerHTML = GALERI.map((g, i) => kotakFoto(g, i, 'button')).join('');
$('ket-galeri').textContent = 'Tekan foto untuk melihatnya lebih besar.';
const satuRel = GALERI.map((g, i) => kotakFoto(g, i, 'div')).join('');
$('rel').innerHTML = `<div>${satuRel}</div><div aria-hidden="true">${satuRel}</div>`;
$('jeda').onclick = () => { const j = $('rel').classList.toggle('diam'); $('jeda').setAttribute('aria-pressed', j); $('jeda').textContent = j ? 'Jalankan lagi' : 'Jeda gerakan'; };
let ke = 0;
const adaFoto = () => semua('#isi-galeri .ada-foto').map(b => +b.dataset.ke);
function bukaFoto(i) { ke = i; const g = GALERI[i]; $('foto-besar').src = g.foto; $('foto-besar').alt = g.teks; $('teks-besar').textContent = g.teks; if (!$('lihat-foto').open) $('lihat-foto').showModal(); }
const geser = n => { const a = adaFoto(); bukaFoto(a[(a.indexOf(ke) + n + a.length) % a.length]); };
$('isi-galeri').onclick = e => { const b = e.target.closest('.ada-foto'); if (b) bukaFoto(+b.dataset.ke); };
$('foto-maju').onclick = () => geser(1); $('foto-mundur').onclick = () => geser(-1); $('foto-tutup').onclick = () => $('lihat-foto').close();
$('lihat-foto').onclick = e => { if (e.target === $('lihat-foto')) $('lihat-foto').close(); };
$('lihat-foto').onkeydown = e => { if (e.key === 'ArrowRight') geser(1); if (e.key === 'ArrowLeft') geser(-1); };

/* ---------- Kotak doa ---------- */
const doaSiap = S.formDoa && S.kolomDoa, formDoa = $('form-doa'), isiDoa = $('isi-doa'), namaDoa = $('nama-doa');
if (doaSiap) { formDoa.action = S.formDoa; isiDoa.name = S.kolomDoa; if (S.kolomNama) namaDoa.name = S.kolomNama; }
$('ket-doa').textContent = doaSiap ? 'Doamu tidak ditampilkan di website. Setelah dikirim, halaman konfirmasi Google Form akan terbuka.'
  : 'Doamu tidak ditampilkan di website. Kotak doa belum tersambung ke Google Form, jadi untuk sementara dikirim lewat email dan alamat emailmu akan terlihat.';
formDoa.onsubmit = e => {
  semua('.kotak').forEach(k => { k.classList.remove('kirim'); void k.getBoundingClientRect(); k.classList.add('kirim'); });
  if (doaSiap) { $('kabar-doa').textContent = 'Lihat halaman yang baru terbuka untuk memastikan doamu sudah tercatat.'; setTimeout(() => formDoa.reset(), 500); return; }
  e.preventDefault();
  $('kabar-doa').textContent = `Aplikasi email akan terbuka. Kalau tidak, salin doamu dan kirim ke ${S.email}.`;
  location.href = `mailto:${S.email}?subject=${encodeURIComponent('Permohonan doa')}&body=${encodeURIComponent(isiDoa.value + (namaDoa.value ? '\n\n' + namaDoa.value : ''))}`;
};
// Khusus pratinjau di Claude: tulisan tidak hilang saat halaman diperbarui
window.claude?.hot?.snapshot(() => ({ doa: isiDoa.value, nama: namaDoa.value }));
window.claude?.hot?.ready?.(d => { if (d?.doa) isiDoa.value = d.doa; if (d?.nama) namaDoa.value = d.nama; });

/* ---------- Cell group dan poin ---------- */
const cg = JADWAL_CG.map((c, i) => ({ ...c, nama: 'Cell Group ' + (i + 1) }));
const cgNanti = cg.filter(c => !c.tanggal || c.tanggal >= hariIni), cgLama = cg.filter(c => c.tanggal && c.tanggal < hariIni).reverse();
const panjang = t => fmt(tgl(t), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
$('jadwal').innerHTML = cgNanti.length ? cgNanti.slice(0, 1).map(c => `<div class="jadwal"><h3>Berikutnya: ${c.nama}</h3><dl>${[
  ['Tema', c.tema], ['Tanggal', c.tanggal && panjang(c.tanggal)], ['Jam', c.jam && c.jam + ' WIB'], ['Tempat', c.tempat]
].map(([a, b]) => `<div><dt>${a}</dt><dd>${aman(b || 'Menyusul')}</dd></div>`).join('')}</dl></div>`).join('') : '<p>Jadwal berikutnya menyusul.</p>';
$('jadwal-lama').innerHTML = cgLama.map(c => { const d = tgl(c.tanggal); return `<article><div class="tgl"><b>${d.getDate()}</b>${fmt(d, { month: 'short' })} ${d.getFullYear()}</div><div><p class="ket">${c.nama}</p><h3>${aman(c.tema || 'Tema belum diisi')}</h3><p>${panjang(c.tanggal)}${c.jam ? ', ' + aman(c.jam) + ' WIB' : ''}</p><p>Tempat: ${aman(c.tempat || 'Belum diisi')}</p></div></article>`; }).join('') || '<p>Belum ada.</p>';
$('daftar-aturan').innerHTML = ATURAN.map(a => `<li>${aman(a.aksi)}<b>+${a.poin}</b></li>`).join('');
if ($('hadiah')) $('hadiah').textContent = HADIAH;
function gambarPoin(data) {
  const kel = {};
  data.forEach(p => (kel[p.kelompok] ??= []).push(p));
  const r = Object.entries(kel).map(([nama, a]) => ({ nama, a: [...a].sort((x, y) => y.poin - x.poin), n: a.reduce((s, p) => s + p.poin, 0) })).sort((x, y) => y.n - x.n);
  const maks = Math.max(1, ...r.map(k => k.n));
  $('skor').innerHTML = r.map(k => `<details${k === r[0] && k.n ? ' open' : ''}><summary><span class="no">${k.n ? r.findIndex(x => x.n === k.n) + 1 : '-'}</span><span class="nm">${aman(k.nama)}</span><span class="jml">${k.n}</span><i style="--p:${k.n / maks * 100}%"></i></summary><ol>${k.a.map(p => `<li><span>${aman(p.nama)}</span><b>${p.poin}</b></li>`).join('')}</ol></details>`).join('');
  window.siapkanGerak?.();
  if (!r[0].n) { $('teratas').innerHTML = '<h3>Belum ada poin</h3><p>Peringkat muncul setelah kehadiran cell group dicatat.</p>'; return; }
  const atas = r.filter(k => k.n === r[0].n);
  $('teratas').innerHTML = `<h3 style="font-size:24px">${atas.map(k => aman(k.nama)).join(' & ')}</h3><p>${r[0].n} poin dari ${atas.reduce((s, k) => s + k.a.length, 0)} anggota.</p>`;
}
// Membaca CSV, termasuk nilai yang diapit tanda kutip
function bacaCSV(t) {
  const baris = []; let b = [], s = '', q = false;
  for (let i = 0; i < t.length; i++) { const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { s += '"'; i++; } else q = false; } else s += c; }
    else if (c === '"') q = true; else if (c === ',') { b.push(s); s = ''; }
    else if (c === '\n') { b.push(s); baris.push(b); b = []; s = ''; } else if (c !== '\r') s += c; }
  if (s || b.length) { b.push(s); baris.push(b); }
  const kepala = baris.shift().map(x => x.trim().toLowerCase()), kol = n => kepala.indexOf(n);
  if (['nama', 'kelompok', 'poin'].some(n => kol(n) < 0)) throw Error('Kolom harus: nama, kelompok, poin');
  return baris.map(x => ({ nama: x[kol('nama')], kelompok: x[kol('kelompok')], poin: Number(x[kol('poin')]) || 0 })).filter(p => p.nama && p.kelompok);
}
if (!S.csvPoin) gambarPoin(POIN);
else {
  $('skor').textContent = $('teratas').textContent = 'Memuat poin…';
  semua('#poin [data-contoh], #beranda [data-contoh=CELLGROUP]').forEach(e => e.hidden = true);
  // Alamat dibuat unik supaya browser tidak memakai salinan lama; dicoba ulang sekali kalau gagal
  const ambil = () => fetch(S.csvPoin + '&t=' + Date.now(), { cache: 'no-store' }).then(r => { if (!r.ok) throw Error(r.status); return r.text(); })
    .then(t => { const d = bacaCSV(t); if (!d.length) throw Error('Kosong'); return d; });
  const pesan = location.protocol === 'file:'
    ? 'Peringkat poin tidak bisa tampil kalau file dibuka langsung dari komputer. Buka lewat Live Server atau website yang sudah online.'
    : 'Poin belum bisa dimuat. Coba lagi nanti.';
  ambil().catch(() => new Promise(r => setTimeout(r, 1500)).then(ambil)).then(gambarPoin)
    .catch(e => { console.error('Poin gagal dimuat:', e); $('skor').textContent = $('teratas').textContent = pesan; });
}

/* ---------- Renungan ---------- */
const tulisan = (r, buka) => `<details${buka ? ' open' : ''}><summary>${aman(r.judul)}<small>${aman(r.ayat)}</small></summary>${r.isi.map(p => `<p>${aman(p)}</p>`).join('')}</details>`;
$('renungan-semua').innerHTML = RENUNGAN.map((r, i) => tulisan(r, !i)).join('');
$('renungan-beranda').innerHTML = RENUNGAN.slice(0, 1).map(r => tulisan(r, true)).join('');

/* ---------- Gerakan ---------- */
if (gerak) {
  // Debu emas
  semua('.debu').forEach(d => d.innerHTML = Array.from({ length: 22 }, () => `<i style="left:${Math.random() * 100}%;top:${20 + Math.random() * 75}%;--s:${3 + Math.random() * 5}px;--d:${6 + Math.random() * 8}s;--t:-${Math.random() * 12}s"></i>`).join(''));
  // Isi muncul saat digulir
  const muncul = new IntersectionObserver(l => l.forEach(x => {
    if (!x.isIntersecting) return;
    muncul.unobserve(x.target); x.target.classList.add('ada');
    if (x.target.matches('.skor details')) hitung(x.target.querySelector('.jml'));
  }), { threshold: .12 });
  const hitung = e => { const n = +e.textContent, mulai = performance.now(); const langkah = t => { const p = Math.min(1, (t - mulai) / 1100); e.textContent = Math.round(n * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(langkah); }; requestAnimationFrame(langkah); };
  window.siapkanGerak = () => ['.pita h2', '.pita .dua>div', '.kepala h1', '.kepala p', '.acara article', '.sambut', '.inti .orang', '.inti .tali', '.divisi', '.regu', '.galeri figure', '.jadwal', '.skor details', '.aturan li', '.layanan article', '.baca details', '.kalender section', '.jejak li', '.ajak .kotak'].forEach(s => semua(s).forEach(e => {
    if (e.classList.contains('muncul') || (s === '.pita h2' && e.closest('.dua'))) return;
    e.classList.add('muncul'); e.style.setProperty('--i', Math.min([...e.parentNode.children].indexOf(e), 8)); muncul.observe(e);
  }));
  siapkanGerak();
  // Lapisan kastil bergerak beda kecepatan, garis emas menunjukkan posisi gulir
  const lapis = semua('[data-laju]'), maju = document.querySelector('.maju'); let antre = false;
  const gulir = () => { antre = false; const y = scrollY, h = document.documentElement.scrollHeight - innerHeight; maju.style.transform = `scaleX(${h > 0 ? y / h : 0})`; if (y < 1200) lapis.forEach(e => e.style.transform = `translateY(${y * e.dataset.laju}px)`); };
  addEventListener('scroll', () => { if (!antre) { antre = true; requestAnimationFrame(gulir); } }, { passive: true });
}
setTimeout(() => document.documentElement.classList.remove('pertama'), 2600);

tampil();
}
