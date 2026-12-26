/**
 * Satu sumber konten: dipakai komponen UI *dan* structured data (JSON-LD).
 * NADA: hasil bisnis — penjualan, biaya, kecepatan, risiko. Bukan kerajinan
 * teknis ("kode yang rapi", "arsitektur bersih") karena itu tidak menjual.
 * CATATAN: angka, hasil proyek, dan kontak masih placeholder — ganti sebelum publish.
 */

export type Stat = { v: string; suf: string; label: string };
export type Service = {
  n: string;
  title: string;
  desc: string;
  tags: string[];
};
export type CaseStudy = {
  fig: string;
  kind: string;
  title: string;
  meta: string[];
  desc: string;
  result: string[];
};
export type Post = {
  slug: string;
  date: string;
  iso: string;
  cat: string;
  title: string;
  excerpt: string;
  /** paragraf isi artikel — konten contoh, ganti sebelum publish */
  body: string[];
};
export type Faq = { q: string; a: string };

export const STATS: Stat[] = [
  { v: "10", suf: "", label: "Proyek terselesaikan" },
  { v: "6", suf: "", label: "Layanan" },
  { v: "7", suf: "", label: "Bidang usaha" },
  { v: "24", suf: "jam", label: "Support" },
];

export const VISI =
  "Menjadi mitra teknologi yang membuat bisnis dan layanan publik di Indonesia bergerak lebih cepat — penjualan naik, biaya operasional turun, dan keputusan diambil dari angka yang benar, bukan perkiraan.";

export const MISI: string[] = [
  "Membereskan masalah yang paling mahal lebih dulu: stok tidak akurat, laporan terlambat, pelanggan kabur karena lambat dilayani.",
  "Mengubah pekerjaan manual yang menyita jam kerja menjadi alur otomatis yang jalan sendiri.",
  "Menyerahkan sistem yang langsung dipakai di hari pertama — bukan proyek yang berhenti di presentasi.",
  "Menjaga hasil tetap terukur: setiap proyek punya angka sebelum dan sesudah.",
];

export const SERVICES: Service[] = [
  {
    n: "01",
    title: "Custom Software",
    desc: "Website, aplikasi mobile, dan dashboard sesuai alur kerja Anda — data menyatu di satu layar.",
    tags: ["Website", "Mobile App", "Dashboard", "Multi-cabang"],
  },
  {
    n: "02",
    title: "Custom AI & Automation",
    desc: "Mengotomasi pekerjaan: membalas pesan pelanggan, membaca dokumen, dan menyusun laporan.",
    tags: ["Otomasi", "Dokumen", "Chatbot", "Prediksi"],
  },
  {
    n: "03",
    title: "AI Gateway",
    desc: "Satu pintu untuk semua model AI: kendali biaya, kuota tim, dan ganti model tanpa ubah aplikasi.",
    tags: ["Multi-model", "Biaya", "Kuota", "Log"],
  },
  {
    n: "04",
    title: "Audit & Keamanan",
    desc: "Menutup celah akses dan data bocor sebelum jadi masalah, sekaligus menyiapkan audit.",
    tags: ["Akses", "Data pribadi", "Audit", "Risiko"],
  },
  {
    n: "05",
    title: "Konsultasi IT",
    desc: "Peta jalan digital yang masuk akal untuk anggaran Anda: apa yang dibangun tahun ini, apa yang ditunda, dan mana yang paling cepat menghasilkan.",
    tags: ["Prioritas", "Anggaran", "Rencana"],
  },
  {
    n: "06",
    title: "Maintenance & Operasional",
    desc: "Sistem tetap hidup saat ramai, data aman, dan biaya bulanan terkendali — termasuk pemantauan, pencadangan, dan pendampingan berkala.",
    tags: ["Uptime", "Backup", "Biaya", "Pendampingan"],
  },
];

export const CASES: CaseStudy[] = [
  {
    fig: "01",
    kind: "Retail",
    title: "Kasir Multi-Cabang",
    meta: ["14 cabang", "Retail", "2025"],
    desc: "Stok saling pinjam antar cabang tidak pernah tercatat. Sekarang transaksi tetap jalan saat internet putus, dan stok keempat belas cabang cocok sendiri setiap malam.",
    result: ["Omzet tercatat 3× lebih banyak", "Selisih stok −78%", "Tutup buku 3 hari → 2 jam"],
  },
  {
    fig: "02",
    kind: "Publik",
    title: "Portal Layanan Warga",
    meta: ["12 jenis surat", "Layanan publik", "2025"],
    desc: "Warga harus datang dua kali untuk satu surat. Sekarang pengajuan, verifikasi berjenjang, dan tanda tangan berjalan satu alur yang bisa dilacak dari HP.",
    result: ["Waktu layanan 6 hari → 40 menit", "Antrean turun 64%", "Keluhan tidak terjawab −90%"],
  },
  {
    fig: "03",
    kind: "Logistik",
    title: "Dashboard Armada",
    meta: ["Armada", "Distribusi", "2024"],
    desc: "Posisi dan status kirim hanya diketahui lewat telepon. Sekarang pengawas melihat semuanya satu layar dan bisa membetulkan rute sebelum barang terlambat.",
    result: ["Biaya BBM −11%", "Ketepatan kirim +23%", "Telpon ke sopir −70%"],
  },
  {
    fig: "04",
    kind: "Jasa",
    title: "Absensi Tim Lapangan",
    meta: ["200 karyawan", "Jasa", "2024"],
    desc: "Rekap absen dikerjakan manual dari foto dan chat, rawan titip absen. Sekarang lokasi terverifikasi radius dan rekap jadi otomatis tiap hari.",
    result: ["Rekap 4 jam → 2 menit", "Titip absen 0", "Gaji tidak pernah telat bayar"],
  },
];

export const POSTS: Post[] = [
  {
    slug: "estimasi-proyek-software-meleset",
    date: "12 Feb 2026",
    iso: "2026-02-12",
    cat: "Biaya",
    title: "Kenapa estimasi proyek software selalu meleset — dan siapa yang menanggungnya",
    excerpt:
      "Estimasi yang dibuat sebelum proses bisnis dipetakan hanyalah tebakan. Yang menanggung selisihnya selalu dua pihak: klien dan tim yang mengerjakan.",
    body: [
      "Estimasi proyek software hampir selalu disusun dari daftar fitur, padahal pekerjaan sebenarnya ada di alur kerja yang belum dipetakan: siapa menyetujui apa, data dari mana masuk, dan apa yang terjadi kalau internet putus.",
      "Selisih terbesar biasanya datang dari hal yang dianggap sepele — integrasi ke sistem lama, perubahan permission, dan uji coba di lapangan. Semua itu jarang disebut di penawaran awal karena belum ada yang mencatatnya.",
      "Cara paling jujur menekan selisih: petakan proses lebih dulu, pecah pekerjaan menjadi tahap kecil yang bisa didemokan tiap dua minggu, dan sepakati sejak awal siapa yang menanggung bila lingkup berubah.",
    ],
  },
  {
    slug: "sistem-custom-atau-langganan-aplikasi",
    date: "28 Jan 2026",
    iso: "2026-01-28",
    cat: "Keputusan",
    title: "Sistem custom atau langganan aplikasi: mana yang lebih murah dalam 3 tahun?",
    excerpt:
      "Perbandingan biaya tidak berhenti di harga langganan bulanan. Hitung juga biaya kerja manual, integrasi, dan biaya keluar dari platform.",
    body: [
      "Aplikasi langganan menang di bulan pertama: langsung pakai, tanpa biaya pengembangan. Namun biayanya terus berjalan per pengguna atau per transaksi, dan alur kerjanya mengikuti apa yang tersedia, bukan sebaliknya.",
      "Sistem custom mahal di awal, tetapi setelah berjalan biaya bulanannya cenderung tetap. Selama tiga tahun, keputusan sebenarnya tergantung pada seberapa unik proses bisnis Anda dan seberapa banyak pengguna yang akan memakainya.",
      "Jujur soal angkanya: tulis biaya langganan setahun, biaya kerja manual yang masih tersisa, dan biaya integrasi. Bandingkan dengan estimasi pengembangan dan perawatan. Angka yang sama akan memberi jawaban yang jelas.",
    ],
  },
  {
    slug: "kebocoran-data-bukan-hacker",
    date: "09 Jan 2026",
    iso: "2026-01-09",
    cat: "Risiko",
    title: "Kebocoran data yang paling mahal biasanya bukan soal hacker",
    excerpt:
      "Akses terlalu lebar, berkas berisi data pelanggan di folder bersama, dan ekspor Excel yang berpindah lewat chat — itulah kebocoran yang paling sering terjadi.",
    body: [
      "Insiden data yang mahal jarang dimulai dari serangan canggih. Lebih sering karena seorang staf mengekspor data pelanggan ke spreadsheet lalu mengirimkannya ke grup chat agar cepat selesai.",
      "Akses yang diberikan sekali dan tidak pernah dicabut juga masalah: mantan karyawan masih bisa membuka dashboard, vendor masih punya akun admin, dan kata sandi yang sama dipakai di banyak tempat.",
      "Mitigasi yang paling murah dilakukan lebih dulu: batasi akses per peran, catat siapa membuka data apa, dan pastikan data bisa dihapus saat tidak lagi diperlukan. Audit keamanan bukan langkah terakhir, melainkan cara memeriksa kebiasaan ini secara berkala.",
    ],
  },
  {
    slug: "biaya-tersembunyi-sistem-ditambal",
    date: "18 Des 2025",
    iso: "2025-12-18",
    cat: "Operasional",
    title: "Biaya tersembunyi dari sistem yang terus ditambal",
    excerpt:
      "Setiap tambalan menyelesaikan masalah hari ini, tetapi menambah satu ketergantungan yang harus dijaga selamanya. Biayanya muncul sebagai lembur, waktu henti, dan fitur yang tak jadi.",
    body: [
      "Sistem yang terus ditambal terlihat berjalan, tetapi setiap perubahan kecil berisiko memecahkan sesuatu yang lain. Tim menghabiskan waktunya untuk memastikan tambalan lama tidak tumbang, bukan untuk mengerjakan kebutuhan baru.",
      "Biaya tersembunyinya tidak muncul di invoice: lembur saat sistem lambat, waktu henti ketika satu modul gagal, dan peluang fitur yang tertunda berbulan-bulan.",
      "Jalan keluar yang realistis bukan selalu menulis ulang semuanya. Mulai dari memetakan bagian yang paling sering rusak, memisahkannya dengan batas yang jelas, dan menambahkan uji otomatis agar perbaikan berikutnya tidak merusak yang lama.",
    ],
  },
];

export const FAQ: Faq[] = [
  {
    q: "Berapa lama sampai sistemnya bisa dipakai?",
    a: "Rata-rata 6–12 minggu: 1–2 minggu memetakan proses bisnis, 4–8 minggu pengerjaan bertahap dengan demo tiap dua minggu, lalu 1–2 minggu uji coba dan pelatihan. Anda sudah bisa mencoba sistemnya sejak minggu ketiga, bukan menunggu semuanya selesai.",
  },
  {
    q: "Berapa biayanya dan bagaimana cara menghitungnya?",
    a: "Biaya ditentukan jumlah alur kerja, integrasi ke sistem lain, dan tingkat keamanan yang dibutuhkan. Kami beri rentang angka setelah sesi pemetaan 30 menit, bukan setelah berbulan-bulan. Model kerja: harga tetap untuk lingkup jelas, atau bulanan untuk pengembangan berkelanjutan.",
  },
  {
    q: "Bisakah melanjutkan sistem yang sudah ada dan bermasalah?",
    a: "Bisa. Kami periksa dulu 3–5 hari untuk menilai kondisi sistem, data, dan risiko. Hasilnya laporan tertulis berisi rekomendasi: lanjutkan, rapikan sebagian, atau ganti. Anda memutuskan setelah melihat temuan, bukan setelah membayar proyek penuh.",
  },
  {
    q: "Siapa pemilik sistem, kode, dan data setelah selesai?",
    a: "Seluruhnya milik Anda. Repositori, dokumentasi, akses server, dan data diserahkan penuh — tanpa lisensi tersembunyi dan tanpa biaya per pengguna.",
  },
  {
    q: "Bagaimana kalau ada masalah setelah sistem berjalan?",
    a: "Ada garansi 30 hari untuk kerusakan akibat pekerjaan kami, plus pilihan pendampingan bulanan dengan waktu respons yang disepakati. Anda juga dilatih agar bisa menangani perubahan kecil sendiri.",
  },
  {
    q: "Bagaimana kalau kebutuhan berubah di tengah jalan?",
    a: "Perubahan dicatat, diperkirakan dampaknya pada biaya dan jadwal, lalu Anda yang memutuskan. Tidak ada tagihan kejutan dan tidak ada pekerjaan yang berjalan tanpa persetujuan Anda.",
  },
  {
    q: "Apakah data kami dipakai untuk melatih model AI?",
    a: "Tidak. Data klien tidak kami pakai untuk melatih model milik kami. Untuk proyek AI, data berjalan di lingkungan yang disepakati, akses dibatasi per peran, dan bisa dihapus seluruhnya saat proyek selesai.",
  },
];
