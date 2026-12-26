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

export type Tujuan = { title: string; desc: string; icon: string };

export const TUJUAN: Tujuan[] = [
  {
    title: "Penjualan naik",
    desc: "Menutup celah transaksi yang hilang dan mempercepat respons sehingga lebih banyak peluang berubah menjadi penjualan.",
    icon: "M4 19V5m0 14h16M8 15l3-4 3 3 4-6",
  },
  {
    title: "Biaya operasional turun",
    desc: "Mengganti pekerjaan manual berulang dengan alur otomatis yang mengurangi jam kerja, lembur, dan kesalahan.",
    icon: "M3 7V5h16v3M3 8h18v12H3V8Zm18 4h-6v4h6",
  },
  {
    title: "Layanan lebih cepat",
    desc: "Memangkas antrean dan waktu tunggu pelanggan atau warga dengan proses yang bisa dilacak dari awal sampai selesai.",
    icon: "m13 2-9 12h7l-1 8L21 9h-8V2Z",
  },
  {
    title: "Keputusan berbasis data",
    desc: "Menyediakan laporan yang benar dan tepat waktu agar keputusan diambil dari angka, bukan perkiraan.",
    icon: "M4 6h16M4 12h16M4 18h10",
  },
  {
    title: "Sistem yang dipakai",
    desc: "Menyerahkan sistem yang langsung dipakai di hari pertama dan tetap terawat setelah proyek selesai.",
    icon: "M20 6 9 17l-5-5",
  },
  {
    title: "Kemandirian tim",
    desc: "Menyerahkan kode, dokumentasi, dan pelatihan penuh sehingga tim internal mampu mengelola sistemnya sendiri.",
    icon: "M12 3 5 6v6c0 4.4 3 7.3 7 9 4-1.7 7-4.6 7-9V6l-7-3Z",
  },
];

export const PRINSIP = [
  {
    title: "Hasil terukur",
    desc: "Setiap proyek punya angka sebelum dan sesudah. Keberhasilan diukur dari dampak bisnis, bukan dari jumlah fitur.",
  },
  {
    title: "Sederhana dan terawat",
    desc: "Kami memilih solusi yang paling sederhana yang menyelesaikan masalah, mudah dirawat, dan tidak mengunci tim Anda.",
  },
  {
    title: "Transparan sejak awal",
    desc: "Asumsi, risiko, rentang waktu, dan biaya disampaikan terbuka. Tidak ada kejutan di tengah jalan.",
  },
  {
    title: "Mitra jangka panjang",
    desc: "Kami ingin sistem tetap berguna setelah serah terima. Pendampingan diberikan sesuai kebutuhan, bukan untuk menambah tagihan.",
  },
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
      "Estimasi proyek software hampir selalu disusun dari daftar fitur, padahal pekerjaan sebenarnya ada di alur kerja yang belum dipetakan: siapa menyetujui apa, data dari mana masuk, bagaimana ketika internet putus, dan apa yang harus terjadi saat ada kesalahan input. Daftar fitur mudah dihitung, tetapi proses bisnis di baliknya yang menentukan berapa lama pekerjaan benar-benar selesai.",
      "Selisih terbesar biasanya datang dari hal yang dianggap sepele: integrasi ke sistem lama, aturan hak akses yang berbeda tiap divisi, data lama yang kotor, dan uji coba di lapangan. Semua itu jarang disebut di penawaran awal karena belum ada yang mencatatnya. Ketika muncul di tengah proyek, perubahan terasa mendadak padahal sebenarnya akibat dari pemetaan yang terlalu cepat.",
      "Masalah berikutnya adalah kebiasaan memberikan satu angka pasti untuk pekerjaan yang belum dipahami. Estimasi yang baik bukan janji tunggal, melainkan rentang yang disertai asumsi: berapa jumlah pengguna, seberapa banyak integrasi, siapa yang menyediakan data uji, dan kapan keputusan bisnis dibutuhkan. Rentang yang jujur lebih berguna daripada angka bulat yang membuat semua pihak lengah.",
      "Perubahan lingkup adalah hal normal dalam proyek yang sehat. Yang membuatnya mahal bukan perubahannya, melainkan tidak adanya kesepakatan sejak awal tentang bagaimana perubahan dicatat, diperkirakan dampaknya, dan siapa yang menyetujuinya. Tanpa mekanisme itu, tim mengerjakan tambahan tanpa waktu, sementara klien merasa semua sudah termasuk dalam harga awal.",
      "Cara paling praktis menekan risiko adalah memecah pekerjaan menjadi tahap kecil yang bisa didemokan setiap dua minggu. Setiap tahap memiliki tujuan yang jelas, kriteria selesai yang bisa diuji, dan keputusan yang harus diambil sebelum lanjut. Dengan begitu, kesalahan pemahaman ketahuan lebih awal saat biaya perbaikannya masih kecil.",
      "Di sisi kontrak, tuliskan asumsi dan hal di luar lingkup secara eksplisit. Sebutkan siapa yang menyediakan akses sistem lama, format data, jadwal feedback, dan mekanisme penerimaan hasil. Kejelasan ini melindungi kedua pihak: tim tahu batas pekerjaannya, dan pemilik bisnis tahu apa yang didapat serta kapan.",
      "Perlu juga disepakati siapa yang menanggung risiko teknis yang berada di luar kendali tim, misalnya keterbatasan API pihak ketiga atau perubahan kebijakan penyedia. Solusinya bukan menghindari risiko, melainkan mencatatnya, menyiapkan rencana cadangan, dan menyepakati cara pengujian bila kondisi tersebut terjadi.",
      "Pada akhirnya, estimasi yang profesional memberi tiga hal: rentang waktu dan biaya yang masuk akal, daftar asumsi yang terbuka, serta kesepakatan cara menangani perubahan. Bisnis dapat mengambil keputusan dengan tenang, dan tim dapat bekerja dengan target yang realistis tanpa harus menutupi selisih di kemudian hari.",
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
      "Aplikasi langganan selalu menang di bulan pertama: langsung bisa dipakai, tanpa biaya pengembangan awal, dan fiturnya sudah teruji untuk banyak pelanggan. Namun keputusan yang hanya melihat harga bulanan mudah melewatkan biaya yang tumbuh perlahan seiring jumlah pengguna, transaksi, dan kebutuhan integrasi.",
      "Biaya total kepemilikan mencakup lebih dari sekadar tagihan langganan. Ada biaya per pengguna tambahan, paket fitur yang harus dinaikkan, integrasi ke sistem lain, migrasi data saat keluar, hingga waktu tim yang habis untuk menyesuaikan proses kerja dengan alur aplikasi. Semakin unik proses bisnis, semakin banyak pekerjaan manual yang tetap tersisa di pinggir aplikasi.",
      "Sistem custom mahal di awal, tetapi biaya bulanannya cenderung lebih terprediksi karena tidak terikat jumlah transaksi atau pengguna. Investasi utamanya ada pada pembangunan, lalu pemeliharaan berkala: pembaruan keamanan, penyesuaian aturan bisnis, dan perbaikan yang muncul setelah dipakai. Kuncinya adalah memelihara sistem sebagai aset, bukan membiarkannya menua tanpa perawatan.",
      "Aplikasi langganan paling tepat ketika proses bisnis mengikuti praktik umum, tim masih kecil, kecepatan peluncuran lebih penting, dan tidak ada kebutuhan integrasi yang rumit. Untuk kasir sederhana, administrasi rapat, atau pengelolaan tugas harian, memakai layanan yang sudah matang jauh lebih hemat waktu dan tenaga daripada membangun dari nol.",
      "Sistem custom lebih masuk akal ketika proses bisnis menjadi pembeda utama, misalnya aturan harga yang rumit, persetujuan berjenjang, integrasi banyak cabang, atau pelaporan yang harus mengikuti format internal. Dalam kondisi ini, memaksa proses masuk ke aplikasi langganan justru menimbulkan pekerjaan ganda dan risiko salah data.",
      "Pendekatan hybrid sering menjadi kompromi terbaik: gunakan aplikasi langganan untuk fungsi umum seperti email, akuntansi, atau manajemen tugas, lalu bangun modul custom hanya untuk inti bisnis yang benar-benar unik. Dengan batas integrasi yang jelas, biaya awal tetap terkendali dan nilai pembeda tetap terjaga.",
      "Untuk membandingkan secara adil, hitung biaya selama tiga tahun ke depan. Masukkan biaya berlangganan lengkap dengan kenaikan pengguna, biaya integrasi dan migrasi, biaya pekerjaan manual yang masih berjalan, biaya pelatihan, serta risiko kehilangan data saat keluar dari platform. Tambahkan biaya pengembangan, operasional, dan pemeliharaan untuk opsi custom.",
      "Jawaban akhirnya bukan soal mana yang lebih modern, melainkan mana yang paling sesuai dengan cara bisnis bekerja. Tulis asumsi, bandingkan angka, dan ingat bahwa sistem yang baik adalah sistem yang dipakai setiap hari, bukan sekadar fiturnya paling banyak di daftar.",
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
      "Insiden data yang mahal jarang dimulai dari serangan canggih. Lebih sering karena seorang staf mengekspor data pelanggan ke spreadsheet lalu mengirimkannya ke grup chat agar pekerjaan cepat selesai. Berkas itu berpindah tangan, tersimpan di perangkat pribadi, dan tidak ada yang tahu lagi siapa saja yang sudah membukanya. Celah seperti ini tidak butuh malware, tetapi dampaknya bisa jauh lebih luas karena data yang bocor adalah data yang sah dan masih relevan.",
      "Pola kedua adalah akses yang diberikan sekali lalu tidak pernah dicabut. Mantan karyawan masih bisa membuka dashboard setelah kontrak berakhir, vendor masih memegang akun admin setelah proyek selesai, dan kata sandi yang sama dipakai ulang di beberapa layanan. Dalam kondisi seperti ini, tidak ada yang benar-benar salah memasukkan data, tetapi kontrol aksesnya sudah tidak mencerminkan siapa yang seharusnya masih berwenang. Risiko ini makin besar ketika hak akses diberikan per orang, bukan per peran, sehingga setiap perubahan jabatan menuntut pembersihan manual yang mudah terlewat.",
      "Masalah ketiga sering menempel erat pada proses kerja: data dikumpulkan tanpa batas waktu. Formulir pendaftaran menyimpan nomor KTP, bukti transfer, dan dokumen pendukung selamanya karena tidak ada jadwal hapus. Padahal sebagian besar data hanya dibutuhkan selama proses selesai atau selama kewajiban hukum berlaku. Semakin lama data menumpuk di banyak salinan, semakin sulit mengetahui di mana data tersimpan, siapa yang boleh melihatnya, dan apa yang harus dilakukan ketika terjadi insiden.",
      "Mitigasi yang paling murah selalu dikerjakan lebih dulu. Pertama, terapkan prinsip hak akses minimum: setiap orang hanya mendapat akses sesuai perannya, bukan akses admin untuk semua sistem. Pisahkan hak baca, ubah, ekspor, dan hapus. Satu orang sebaiknya memang bisa mengelola data operasional, tetapi tidak otomatis bisa mengekspor seluruh basis pelanggan. Untuk vendor dan karyawan yang baru keluar, tetapkan langkah pencabutan akses yang punya daftar periksa dan batas waktu yang jelas.",
      "Kedua, batasi ekspor dan pemindahan data. Sebelum data pelanggan keluar dari sistem, tentukan apakah ekspor Anda memang diperlukan, formatnya apa, dan siapa yang bertanggung jawab menghapus berkas sementara. Hindari mengirim data mentah lewat grup chat atau surel pribadi. Jika kolaborasi pihak ketiga diperlukan, gunakan folder terbatas dengan masa akses yang bisa dicabut dan catat siapa yang mengunduh berkas.",
      "Ketiga, pasang pencatatan akses yang cukup untuk menjawab pertanyaan: siapa membuka data apa, kapan, dan untuk keperluan apa. Logs tidak perlu rumit di awal. Minimal catat login, pembukaan modul sensitif, ekspor data, perubahan izin, dan penghapusan. Log sebaiknya tidak bisa diubah oleh pengguna yang dicatat. Dengan pencatatan seperti itu, ketika ada kejadian aneh, investigasi tidak berubah menjadi ingatan siapa yang berbuat apa.",
      "Keempat, tetapkan siklus hidup data. Kelompokkan data berdasarkan kebutuhan: data operasional aktif, data arsip, dan data yang harus dihapus setelah tenggat. Buat jadwal penghapusan atau anonimisasi otomatis untuk data yang tidak lagi diperlukan. Pastikan pencadangan juga mengikuti aturan yang sama agar data yang sudah dihapus tidak tertinggal di cadangan lama tanpa ada yang tahu.",
      "Terakhir, jadikan audit keamanan sebagai pemeriksaan berkala, bukan langkah terakhir sebelum kejadian. Cukup mulai dengan tinjauan peran dan akses tiap tiga bulan, uji apakah akun lama masih aktif, periksa izin berlebih, dan ikuti daftar periksa sederhana dalam peluncuran fitur baru. Bila wajib memenuhi aturan perlindungan data pribadi seperti UU PDP, kebiasaan ini adalah dasar yang jauh lebih kuat daripada dokumen kebijakan yang tidak pernah dijalankan.",
      "Kebocoran yang mahal hampir selalu teringkas dalam tiga pertanyaan: siapa yang masih punya akses, di mana salinan data disimpan, dan kapan data itu terakhir dibersihkan. Jika ketiganya bisa dijawab dengan yakin, risiko terbesar sudah turun drastis. Audit kemudian menjadi alat untuk memastikan jawaban itu tetap benar seiring pertumbuhan organisasi, karyawan baru, dan sistem yang terus bertambah.",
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
      "Sistem yang terus ditambal terlihat berjalan, tetapi di dalamnya menumpuk ketergantungan yang saling mengikat. Setiap perubahan kecil berisiko memecahkan bagian lain, sehingga tim lebih sibuk memastikan tambalan lama tidak tumbang daripada mengerjakan kebutuhan baru. Dalam kondisi itu, sistem seakan hidup, tetapi sebenarnya sedang menggerus waktu dan tenaga organisasi.",
      "Gejalanya biasanya mudah dikenali. Perubahan pada satu formulir tiba-tiba membuat laporan bulanan salah, perbaikan di modul pembayaran membuat antrean pengiriman berhenti, atau tim menunda pembaruan keamanan karena takut merusak alur yang sudah berjalan. Semakin banyak jeda, tolok ukur yang ditambal, dan kode yang hanya dipahami satu orang, semakin mahal biaya perbaikannya.",
      "Biaya tersembunyinya tidak muncul di tagihan vendor. Ia hadir sebagai lembur, waktu henti ketika satu modul gagal, peluang fitur yang tertunda berbulan-bulan, dan karyawan berpengalaman yang habis energi menangani keluhan yang sama berulang kali. Dalam jangka panjang, biaya ini sering lebih besar daripada membangun ulang bagian yang bermasalah dengan benar.",
      "Akarnya biasanya keputusan cepat yang diambil demi mengejar tenggat: fitur ditambahkan tanpa dokumentasi, perubahan kecil dilakukan langsung di server produksi, dan pengujian hanya mengandalkan ingatan. Setiap keputusan masuk akal untuk hari itu, tetapi utang teknisnya dibayar kemudian dengan bunga berupa risiko dan ketergantungan.",
      "Namun tidak semua tambalan buruk. Untuk kebutuhan mendesak yang jelas batas waktunya, perbaikan cepat masih tepat selama dicatat, diberi tenggat untuk dirapikan, dan tidak menjadi pola permanen. Yang berbahaya adalah ketika tambalan berulang menjadi satu-satunya cara kerja, tanpa perencanaan perbaikan dan tanpa kesempatan mengembalikan sistem ke kondisi yang bisa dirawat.",
      "Jalan keluar yang realistis bukan selalu menulis ulang seluruh sistem. Mulailah dengan memetakan bagian yang paling sering rusak dan paling banyak memakan waktu tim. Pisahkan bagian itu dengan batas yang jelas, buat data dan antarmuka yang konsisten, lalu tambahkan uji otomatis untuk alur utama agar perbaikan berikutnya tidak merusak fungsi yang sudah berjalan.",
      "Selanjutnya, dokumentasikan keputusan penting dan cara menjalankan sistem. Pengetahuan yang tersimpan di kepala satu orang adalah risiko operasional. Dokumentasi ringkas tentang arsitektur, alur data, dan langkah pemulihan akan memangkas waktu tanggap ketika terjadi gangguan, sekaligus memudahkan orang baru ikut merawat sistem.",
      "Perawatan terencana selalu lebih murah daripada reaksi darurat. Sisihkan waktu rutin untuk membersihkan kode, memperbarui dependensi, dan menguji pencadangan. Dengan begitu, sistem tetap bisa mengikuti perubahan bisnis tanpa menumpuk tambalan baru yang suatu hari harus dibongkar sekaligus.",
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
