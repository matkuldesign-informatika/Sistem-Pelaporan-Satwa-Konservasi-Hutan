import { EducationArticle, UserAccount, WildlifeReport } from '../types';

// Generate clean, reliable inline SVG artwork data URIs so photos & illustrations always render offline
function makeIllustration(
  bgStart: string,
  bgEnd: string,
  accent: string,
  label: string,
  iconType: 'orangutan' | 'tiger' | 'forest' | 'rhino' | 'elephant' | 'hornbill' | 'trap' | 'river'
): string {
  const icons: Record<string, string> = {
    orangutan: `<circle cx="320" cy="175" r="56" fill="${accent}" opacity="0.9"/><circle cx="302" cy="166" r="6" fill="#17261E"/><circle cx="338" cy="166" r="6" fill="#17261E"/><ellipse cx="320" cy="190" rx="20" ry="14" fill="#E8C3A5"/><path d="M268 240 Q320 205 372 240 L385 310 L255 310 Z" fill="${accent}" opacity="0.85"/>`,
    tiger: `<ellipse cx="320" cy="200" rx="70" ry="52" fill="${accent}"/><path d="M265 162 L280 130 L300 155 Z M375 162 L360 130 L340 155 Z" fill="${accent}"/><path d="M275 182 L298 188 M272 200 L295 202 M365 182 L342 188 M368 200 L345 202" stroke="#17261E" stroke-width="5" stroke-linecap="round"/><circle cx="300" cy="192" r="5" fill="#17261E"/><circle cx="340" cy="192" r="5" fill="#17261E"/>`,
    forest: `<polygon points="220,280 270,130 320,280" fill="${accent}" opacity="0.9"/><polygon points="280,280 340,105 400,280" fill="#2D6A4F"/><polygon points="340,280 395,145 450,280" fill="${accent}" opacity="0.8"/>`,
    rhino: `<ellipse cx="325" cy="215" rx="80" ry="48" fill="${accent}"/><path d="M245 210 L218 175 L252 192 Z" fill="#E9ECEF"/><circle cx="268" cy="202" r="5" fill="#17261E"/><rect x="275" y="250" width="18" height="36" rx="4" fill="${accent}"/><rect x="355" y="250" width="18" height="36" rx="4" fill="${accent}"/>`,
    elephant: `<ellipse cx="330" cy="205" rx="75" ry="55" fill="${accent}"/><path d="M265 205 Q230 220 238 265 Q245 280 258 272" fill="none" stroke="${accent}" stroke-width="18" stroke-linecap="round"/><ellipse cx="300" cy="195" rx="28" ry="38" fill="#52796F" opacity="0.7"/><circle cx="275" cy="190" r="5" fill="#17261E"/>`,
    hornbill: `<ellipse cx="325" cy="210" rx="52" ry="40" fill="#1B4332"/><path d="M278 192 Q215 182 205 215 Q245 218 282 212 Z" fill="${accent}"/><path d="M265 180 Q290 158 312 182 Z" fill="#E76F51"/><circle cx="298" cy="196" r="5" fill="#FFFFFF"/>`,
    trap: `<circle cx="320" cy="200" r="58" fill="none" stroke="${accent}" stroke-width="8" stroke-dasharray="14 10"/><path d="M275 155 L365 245 M365 155 L275 245" stroke="#E76F51" stroke-width="7" stroke-linecap="round"/>`,
    river: `<path d="M80 260 Q200 210 320 250 T560 230 L640 360 L0 360 Z" fill="${accent}" opacity="0.45"/><polygon points="150,245 190,135 230,245" fill="#2D6A4F"/><polygon points="410,240 455,120 500,240" fill="#1B4332"/>`,
  };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgStart}"/>
        <stop offset="100%" stop-color="${bgEnd}"/>
      </linearGradient>
    </defs>
    <rect width="640" height="360" fill="url(#g)"/>
    <circle cx="540" cy="70" r="36" fill="#FFFFFF" opacity="0.12"/>
    <path d="M0 295 Q160 255 320 285 T640 270 L640 360 L0 360 Z" fill="#0F2E24" opacity="0.35"/>
    ${icons[iconType] || icons.forest}
    <rect x="24" y="302" width="592" height="38" rx="8" fill="#0D241C" opacity="0.72"/>
    <text x="40" y="326" font-family="sans-serif" font-size="15" font-weight="600" fill="#EDF5F0">${label}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const INITIAL_USERS: UserAccount[] = [
  {
    id: 'usr-1',
    nama: 'Budi Santoso',
    email: 'pelapor@rimbiwatch.id',
    nomorHp: '081234567890',
    password: 'password123',
    peran: 'pelapor',
    status: 'Aktif',
    createdAt: '2026-09-12',
  },
  {
    id: 'usr-2',
    nama: 'Siti Rahmawati',
    email: 'siti.rahma@mail.id',
    nomorHp: '081345678901',
    password: 'password123',
    peran: 'pelapor',
    status: 'Aktif',
    createdAt: '2026-09-18',
  },
  {
    id: 'usr-3',
    nama: 'Raka Pratama',
    email: 'petugas@rimbiwatch.id',
    nomorHp: '081567890123',
    password: 'password123',
    peran: 'petugas',
    status: 'Aktif',
    createdAt: '2026-08-20',
  },
  {
    id: 'usr-4',
    nama: 'Dewi Lestari',
    email: 'dewi.bksda@rimbiwatch.id',
    nomorHp: '081678901234',
    password: 'password123',
    peran: 'petugas',
    status: 'Aktif',
    createdAt: '2026-08-25',
  },
  {
    id: 'usr-5',
    nama: 'Andi Wijaya',
    email: 'admin@rimbiwatch.id',
    nomorHp: '081789012345',
    password: 'password123',
    peran: 'admin',
    status: 'Aktif',
    createdAt: '2026-08-01',
  },
  {
    id: 'usr-6',
    nama: 'Hendra Gunawan',
    email: 'hendra.g@mail.id',
    nomorHp: '081901234567',
    password: 'password123',
    peran: 'pelapor',
    status: 'Nonaktif',
    createdAt: '2026-10-05',
  },
];

export const INITIAL_REPORTS: WildlifeReport[] = [
  {
    id: 'rep-1',
    kode: '#001',
    judul: 'Orangutan Terluka di Dekat Perkebunan',
    jenis: 'Satwa Terluka',
    fotoUrl: makeIllustration('#1B4332', '#2D6A4F', '#D97706', 'Dokumentasi: Orangutan Kalimantan (Pongo pygmaeus)', 'orangutan'),
    lokasi: {
      lat: -1.832,
      lng: 113.921,
      alamat: 'Desa Tumbang Nusa, Kab. Pulang Pisau, Kalimantan Tengah',
    },
    deskripsi:
      'Seekor orangutan dewasa terlihat pincang di pinggir hutan sekunder dekat kebun warga. Bagian kaki kiri tampak mengalami luka terbuka dan satwa terlihat lemah.',
    pelaporId: 'usr-1',
    pelaporNama: 'Budi Santoso',
    tanggal: '2026-12-05',
    status: 'Diproses',
    catatanPetugas: 'Tim medis BKSDA Kalimantan Tengah sedang menuju lokasi untuk evakuasi dan pemeriksaan.',
    riwayatStatus: [
      { status: 'Menunggu', tanggal: '2026-12-05 08:15', catatan: 'Laporan diterima oleh sistem.' },
      {
        status: 'Diproses',
        tanggal: '2026-12-05 10:40',
        catatan: 'Diverifikasi valid. Tim penyelamat diterjunkan ke Tumbang Nusa.',
        petugasNama: 'Raka Pratama',
      },
    ],
  },
  {
    id: 'rep-2',
    kode: '#002',
    judul: 'Temuan Jerat Kawat di Jalur Patroli Timur',
    jenis: 'Perburuan Liar',
    fotoUrl: makeIllustration('#264653', '#1B4332', '#F4A261', 'Bukti Lapangan: Jerat Kawat Baja di Zona Inti', 'trap'),
    lokasi: {
      lat: 3.589,
      lng: 97.652,
      alamat: 'Zona Penyangga TN Gunung Leuser, Aceh Tenggara',
    },
    deskripsi:
      'Ditemukan 4 buah jerat kawat baja yang dipasang di jalur lintasan satwa mamalia besar sekitar 1,2 km dari pos pantau timur.',
    pelaporId: 'usr-1',
    pelaporNama: 'Budi Santoso',
    tanggal: '2026-12-06',
    status: 'Menunggu',
    riwayatStatus: [
      { status: 'Menunggu', tanggal: '2026-12-06 14:20', catatan: 'Menunggu verifikasi petugas lapangan.' },
    ],
  },
  {
    id: 'rep-3',
    kode: '#003',
    judul: 'Penebangan Liar di Koridor Gajah Sumatra',
    jenis: 'Kerusakan Habitat',
    fotoUrl: makeIllustration('#143D30', '#344E41', '#52B788', 'Lokasi: Pembukaan Lahan Koridor Hutan Lindung', 'forest'),
    lokasi: {
      lat: -0.451,
      lng: 101.447,
      alamat: 'Hutan Lindung Tesso Nilo, Pelalawan, Riau',
    },
    deskripsi:
      'Terjadi pembukaan lahan seluas kurang lebih 2 hektar menggunakan alat berat di area koridor perlintasan gajah Sumatra.',
    pelaporId: 'usr-2',
    pelaporNama: 'Siti Rahmawati',
    tanggal: '2026-12-02',
    status: 'Selesai',
    catatanPetugas: 'Tim gabungan polisi kehutanan telah mengamankan lokasi, memasang garis batas, dan menindak pelaku.',
    riwayatStatus: [
      { status: 'Menunggu', tanggal: '2026-12-02 09:00' },
      { status: 'Diproses', tanggal: '2026-12-02 13:30', catatan: 'Patroli gabungan menuju Tesso Nilo.', petugasNama: 'Dewi Lestari' },
      {
        status: 'Selesai',
        tanggal: '2026-12-04 16:45',
        catatan: 'Lokasi telah diamankan dan laporan berita acara selesai disusun.',
        petugasNama: 'Dewi Lestari',
      },
    ],
  },
  {
    id: 'rep-4',
    kode: '#004',
    judul: 'Penampakan Harimau Sumatra di Pinggir Sungai',
    jenis: 'Konflik Satwa',
    fotoUrl: makeIllustration('#1B4D3E', '#2D6A4F', '#E76F51', 'Jejak & Pemantauan: Harimau Sumatra (Panthera tigris sumatrae)', 'tiger'),
    lokasi: {
      lat: -2.135,
      lng: 101.489,
      alamat: 'Desa Lempur, Sekitar TN Kerinci Seblat, Jambi',
    },
    deskripsi:
      'Warga menemukan jejak kaki harimau baru di tepi sungai dekat area persawahan pada pagi hari. Tidak ada korban ternak, namun warga khawatir.',
    pelaporId: 'usr-1',
    pelaporNama: 'Budi Santoso',
    tanggal: '2026-12-01',
    status: 'Selesai',
    catatanPetugas: 'Pemasangan kamera jebak dan sosialisasi mitigasi konflik satwa kepada warga desa telah dilakukan.',
    riwayatStatus: [
      { status: 'Menunggu', tanggal: '2026-12-01 07:30' },
      { status: 'Diproses', tanggal: '2026-12-01 09:10', catatan: 'Tim mitigasi konflik satwa bergerak ke Desa Lempur.', petugasNama: 'Raka Pratama' },
      { status: 'Selesai', tanggal: '2026-12-03 15:00', catatan: 'Satwa telah kembali masuk ke zona inti hutan.', petugasNama: 'Raka Pratama' },
    ],
  },
  {
    id: 'rep-5',
    kode: '#005',
    judul: 'Dugaan Perdagangan Burung Rangkong Gading',
    jenis: 'Perdagangan Satwa',
    fotoUrl: makeIllustration('#0F2E24', '#1B4D3E', '#F4A261', 'Bukti Laporan: Rangkong Gading (Rhinoplax vigil)', 'hornbill'),
    lokasi: {
      lat: -0.026,
      lng: 109.342,
      alamat: 'Kawasan Pasar Flamboyan, Pontianak, Kalimantan Barat',
    },
    deskripsi:
      'Terdapat penawaran jual beli paruh dan satwa rangkong secara sembunyi-sembunyi melalui pesan berantai di sekitar area pasar.',
    pelaporId: 'usr-2',
    pelaporNama: 'Siti Rahmawati',
    tanggal: '2026-11-29',
    status: 'Ditolak',
    catatanPetugas: 'Bukti foto tidak sesuai lokasi dan tidak menyertakan tangkapan layar atau identitas sumber yang dapat diverifikasi.',
    riwayatStatus: [
      { status: 'Menunggu', tanggal: '2026-11-29 11:05' },
      {
        status: 'Ditolak',
        tanggal: '2026-11-30 09:20',
        catatan: 'Foto tidak valid / bukan bukti kejadian langsung. Silakan kirim ulang dengan bukti lebih jelas.',
        petugasNama: 'Dewi Lestari',
      },
    ],
  },
  {
    id: 'rep-6',
    kode: '#006',
    judul: 'Kawanan Gajah Melintas di Dekat Jalan Lintas',
    jenis: 'Satwa Dilindungi',
    fotoUrl: makeIllustration('#1E3F35', '#2D6A4F', '#84A98C', 'Pemantauan: Gajah Sumatra (Elephas maximus sumatranus)', 'elephant'),
    lokasi: {
      lat: -5.012,
      lng: 105.775,
      alamat: 'Perbatasan TN Way Kambas, Lampung Timur',
    },
    deskripsi:
      'Sekitar 6 ekor gajah Sumatra terpantau berjalan di dekat batas desa pada sore hari. Mohon pengawasan agar tidak masuk ke kebun jagung warga.',
    pelaporId: 'usr-1',
    pelaporNama: 'Budi Santoso',
    tanggal: '2026-12-06',
    status: 'Menunggu',
    riwayatStatus: [
      { status: 'Menunggu', tanggal: '2026-12-06 17:45', catatan: 'Laporan baru masuk.' },
    ],
  },
];

export const INITIAL_ARTICLES: EducationArticle[] = [
  {
    id: 'art-1',
    judul: 'Mengenal Orangutan Kalimantan & Status Perlindungannya',
    kategori: 'Primata Terancam',
    tanggal: '28 November 2026',
    penulis: 'Tim Konservasi RimbiWatch',
    gambarUrl: makeIllustration('#1B4332', '#2D6A4F', '#D97706', 'Orangutan Kalimantan — Pongo pygmaeus', 'orangutan'),
    ringkasan:
      'Orangutan Kalimantan berstatus Kritis (Critically Endangered) akibat menyusutnya hutan hujan tropis dan konflik ruang hidup.',
    paragraf: [
      'Orangutan Kalimantan (Pongo pygmaeus) merupakan satu-satunya kera besar yang hidup di Asia, tepatnya di Pulau Kalimantan dan Sumatra. Satwa ini memegang peranan ekologis penting sebagai penyebar biji alami yang menjaga regenerasi hutan hujan tropis.',
      'Ancaman utama bagi kelangsungan hidup orangutan meliputi alih fungsi lahan hutan, kebakaran hutan, serta perburuan dan perdagangan ilegal. Ketika habitatnya terfragmentasi, orangutan kerap masuk ke area perkebunan atau permukiman untuk mencari makan.',
      'Jika Anda melihat orangutan dalam kondisi terluka, terisolasi, atau dipelihara secara ilegal, segera buat laporan melalui RimbiWatch dengan melampirkan foto dan titik lokasi agar tim BKSDA dapat melakukan evakuasi aman.',
    ],
  },
  {
    id: 'art-2',
    judul: 'Langkah Aman Saat Menemukan Jejak Harimau Sumatra',
    kategori: 'Mitigasi Konflik',
    tanggal: '22 November 2026',
    penulis: 'Drh. Ratna Sari',
    gambarUrl: makeIllustration('#143D30', '#264653', '#E76F51', 'Harimau Sumatra — Panthera tigris sumatrae', 'tiger'),
    ringkasan:
      'Panduan praktis bagi masyarakat sekitar kawasan hutan dalam merespons tanda keberadaan harimau tanpa membahayakan satwa maupun warga.',
    paragraf: [
      'Harimau Sumatra adalah subspesies harimau terakhir yang masih bertahan di Indonesia. Populasinya diperkirakan kurang dari 600 individu di alam liar dan dilindungi penuh oleh undang-undang.',
      'Apabila masyarakat menemukan jejak kaki, cakaran pohon, atau tanda keberadaan harimau di sekitar desa, hindari tindakan memburu atau memasang jerat. Amankan ternak ke dalam kandang tertutup pada malam hari dan hindari beraktivitas sendirian di tepi hutan saat fajar atau senja.',
      'Laporkan segera lokasi temuan jejak melalui fitur Buat Laporan agar petugas dapat memasang kamera pemantau dan menggiring satwa kembali ke zona inti hutan.',
    ],
  },
  {
    id: 'art-3',
    judul: 'Badak Jawa: Penjaga Senyap Taman Nasional Ujung Kulon',
    kategori: 'Satwa Endemik',
    tanggal: '15 November 2026',
    penulis: 'Balai Konservasi Nusantara',
    gambarUrl: makeIllustration('#1B4D3E', '#344E41', '#A3B18A', 'Badak Jawa — Rhinoceros sondaicus', 'rhino'),
    ringkasan:
      'Menjaga habitat terakhir Badak Jawa di Ujung Kulon dari ancaman perburuan, penyakit, dan tanaman invasif.',
    paragraf: [
      'Badak Jawa (Rhinoceros sondaicus) adalah salah satu mamalia paling langka di dunia. Seluruh populasi liarnya yang tersisa saat ini hanya berada di Semenanjung Ujung Kulon, Banten.',
      'Selain ancaman perburuan cula, kelestarian Badak Jawa juga dipengaruhi oleh menyempitnya ketersediaan pakan akibat tumbuhnya spesies tumbuhan invasif seperti langkap (Arenga obtusifolia) yang menutupi lantai hutan.',
      'Partisipasi aktif masyarakat pesisir dan pelapor digital sangat membantu petugas dalam memantau aktivitas mencurigakan di sekitar zona penyangga taman nasional.',
    ],
  },
  {
    id: 'art-4',
    judul: 'Pentingnya Koridor Alami bagi Gajah Sumatra',
    kategori: 'Ekologi Hutan',
    tanggal: '09 November 2026',
    penulis: 'Raka Pratama',
    gambarUrl: makeIllustration('#1E3F35', '#2D6A4F', '#84A98C', 'Koridor Alami Gajah Sumatra', 'elephant'),
    ringkasan:
      'Mengapa menjaga jalur jelajah gajah tetap tersambung dapat mencegah konflik satwa dan kerusakan lahan pertanian.',
    paragraf: [
      'Gajah Sumatra hidup secara berkelompok dan memiliki daya ingat geografis yang kuat terhadap jalur migrasi tradisional mereka dari satu kawasan hutan ke kawasan lainnya.',
      'Ketika koridor hutan terputus oleh jalan atau pembukaan lahan ilegal, kawanan gajah tidak memiliki pilihan selain melintasi area budidaya manusia. Hal ini memicu konflik yang merugikan kedua belah pihak.',
      'Pelaporan dini terhadap pembukaan lahan ilegal atau penebangan liar di koridor satwa membantu otoritas kehutanan mengambil tindakan pencegahan lebih cepat.',
    ],
  },
  {
    id: 'art-5',
    judul: 'Rangkong Gading: Petani Hutan yang Terancam Punah',
    kategori: 'Burung Dilindungi',
    tanggal: '02 November 2026',
    penulis: 'Tim Edukasi RimbiWatch',
    gambarUrl: makeIllustration('#0F2E24', '#1B4D3E', '#F4A261', 'Rangkong Gading — Rhinoplax vigil', 'hornbill'),
    ringkasan:
      'Mengenal peran vital burung rangkong dalam regenerasi pohon hutan hujan dan upaya menghentikan perburuan paruhnya.',
    paragraf: [
      'Rangkong Gading dikenal sebagai "petani hutan" karena kemampuannya terbang jauh sambil menyebarkan biji buah-buahan hutan berukuran besar yang tidak dapat ditelan burung lain.',
      'Sayangnya, balung (casque) padat di atas paruh Rangkong Gading kerap diburu untuk perdagangan ilegal. Penurunan populasi rangkong berdampak langsung pada kesehatan jangka panjang hutan tropis Indonesia.',
      'Masyarakat dapat berperan dengan menolak membeli produk satwa liar dan melaporkan indikasi perburuan atau perdagangan satwa dilindungi.',
    ],
  },
  {
    id: 'art-6',
    judul: 'Cara Mengidentifikasi & Melaporkan Perambahan Hutan',
    kategori: 'Panduan Pelapor',
    tanggal: '25 Oktober 2026',
    penulis: 'Dewi Lestari',
    gambarUrl: makeIllustration('#143D30', '#1B4332', '#52B788', 'Perlindungan Kawasan Hutan Konservasi', 'river'),
    ringkasan:
      'Panduan menyusun laporan kerusakan habitat yang akurat, aman, dan mudah diverifikasi oleh petugas lapangan.',
    paragraf: [
      'Laporan masyarakat yang lengkap akan mempercepat proses verifikasi dan respons petugas di lapangan. Pastikan Anda memprioritaskan keselamatan diri saat mengambil dokumentasi.',
      'Sertakan foto yang memperlihatkan kondisi sekitar secara jelas, tandai koordinat lokasi pada peta, serta tuliskan patokan geografis seperti nama sungai, desa terdekat, atau jalur pendakian.',
      'Setelah laporan dikirim, Anda dapat memantau perkembangannya secara real-time di halaman Riwayat Laporan hingga statusnya berubah menjadi Diproses dan Selesai.',
    ],
  },
];
