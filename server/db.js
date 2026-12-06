import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'rimbiwatch.db');

export const db = new DatabaseSync(DB_PATH);

export function hashPassword(password) {
  return crypto.createHash('sha256').update(`rimbiwatch:${password}`).digest('hex');
}

function makeIllustration(bgStart, bgEnd, accent, label, iconType) {
  const icons = {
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
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bgStart}"/><stop offset="100%" stop-color="${bgEnd}"/></linearGradient></defs>
    <rect width="640" height="360" fill="url(#g)"/>
    <circle cx="540" cy="70" r="36" fill="#FFFFFF" opacity="0.12"/>
    <path d="M0 295 Q160 255 320 285 T640 270 L640 360 L0 360 Z" fill="#0F2E24" opacity="0.35"/>
    ${icons[iconType] || icons.forest}
    <rect x="24" y="302" width="592" height="38" rx="8" fill="#0D241C" opacity="0.72"/>
    <text x="40" y="326" font-family="sans-serif" font-size="15" font-weight="600" fill="#EDF5F0">${label}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      nama TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      nomor_hp TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      peran TEXT NOT NULL CHECK(peran IN ('pelapor', 'petugas', 'admin')),
      status TEXT NOT NULL CHECK(status IN ('Aktif', 'Nonaktif')),
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reports (
      id TEXT PRIMARY KEY,
      kode TEXT NOT NULL,
      judul TEXT NOT NULL,
      jenis TEXT NOT NULL,
      foto_url TEXT NOT NULL,
      lat REAL NOT NULL,
      lng REAL NOT NULL,
      alamat TEXT NOT NULL,
      deskripsi TEXT NOT NULL,
      pelapor_id TEXT NOT NULL,
      pelapor_nama TEXT NOT NULL,
      tanggal TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('Menunggu', 'Diproses', 'Selesai', 'Ditolak')),
      catatan_petugas TEXT
    );

    CREATE TABLE IF NOT EXISTS report_status_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      report_id TEXT NOT NULL,
      status TEXT NOT NULL,
      tanggal TEXT NOT NULL,
      catatan TEXT,
      petugas_nama TEXT,
      FOREIGN KEY (report_id) REFERENCES reports(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS articles (
      id TEXT PRIMARY KEY,
      judul TEXT NOT NULL,
      kategori TEXT NOT NULL,
      tanggal TEXT NOT NULL,
      penulis TEXT NOT NULL,
      gambar_url TEXT NOT NULL,
      ringkasan TEXT NOT NULL,
      paragraf_json TEXT NOT NULL
    );
  `);

  const userCount = db.prepare('SELECT COUNT(*) AS count FROM users').get().count;
  if (userCount === 0) {
    const defaultHash = hashPassword('password123');
    const insertUser = db.prepare(`
      INSERT INTO users (id, nama, email, nomor_hp, password_hash, peran, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const seedUsers = [
      ['usr-1', 'Budi Santoso', 'pelapor@rimbiwatch.id', '081234567890', defaultHash, 'pelapor', 'Aktif', '2026-09-12'],
      ['usr-2', 'Siti Rahmawati', 'siti.rahma@mail.id', '081345678901', defaultHash, 'pelapor', 'Aktif', '2026-09-18'],
      ['usr-3', 'Raka Pratama', 'petugas@rimbiwatch.id', '081567890123', defaultHash, 'petugas', 'Aktif', '2026-08-20'],
      ['usr-4', 'Dewi Lestari', 'dewi.bksda@rimbiwatch.id', '081678901234', defaultHash, 'petugas', 'Aktif', '2026-08-25'],
      ['usr-5', 'Andi Wijaya', 'admin@rimbiwatch.id', '081789012345', defaultHash, 'admin', 'Aktif', '2026-08-01'],
      ['usr-6', 'Hendra Gunawan', 'hendra.g@mail.id', '081901234567', defaultHash, 'pelapor', 'Nonaktif', '2026-10-05'],
    ];
    for (const u of seedUsers) insertUser.run(...u);
  }

  const reportCount = db.prepare('SELECT COUNT(*) AS count FROM reports').get().count;
  if (reportCount === 0) {
    const insertReport = db.prepare(`
      INSERT INTO reports (id, kode, judul, jenis, foto_url, lat, lng, alamat, deskripsi, pelapor_id, pelapor_nama, tanggal, status, catatan_petugas)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const insertHistory = db.prepare(`
      INSERT INTO report_status_history (report_id, status, tanggal, catatan, petugas_nama)
      VALUES (?, ?, ?, ?, ?)
    `);

    const seedReports = [
      {
        id: 'rep-1',
        kode: '#001',
        judul: 'Orangutan Terluka di Dekat Perkebunan',
        jenis: 'Satwa Terluka',
        fotoUrl: makeIllustration('#1B4332', '#2D6A4F', '#D97706', 'Dokumentasi: Orangutan Kalimantan (Pongo pygmaeus)', 'orangutan'),
        lat: -1.832,
        lng: 113.921,
        alamat: 'Desa Tumbang Nusa, Kab. Pulang Pisau, Kalimantan Tengah',
        deskripsi: 'Seekor orangutan dewasa terlihat pincang di pinggir hutan sekunder dekat kebun warga. Bagian kaki kiri tampak mengalami luka terbuka dan satwa terlihat lemah.',
        pelaporId: 'usr-1',
        pelaporNama: 'Budi Santoso',
        tanggal: '2026-12-05',
        status: 'Diproses',
        catatanPetugas: 'Tim medis BKSDA Kalimantan Tengah sedang menuju lokasi untuk evakuasi dan pemeriksaan.',
        history: [
          ['Menunggu', '2026-12-05 08:15', 'Laporan diterima oleh sistem.', null],
          ['Diproses', '2026-12-05 10:40', 'Diverifikasi valid. Tim penyelamat diterjunkan ke Tumbang Nusa.', 'Raka Pratama'],
        ],
      },
      {
        id: 'rep-2',
        kode: '#002',
        judul: 'Temuan Jerat Kawat di Jalur Patroli Timur',
        jenis: 'Perburuan Liar',
        fotoUrl: makeIllustration('#264653', '#1B4332', '#F4A261', 'Bukti Lapangan: Jerat Kawat Baja di Zona Inti', 'trap'),
        lat: 3.589,
        lng: 97.652,
        alamat: 'Zona Penyangga TN Gunung Leuser, Aceh Tenggara',
        deskripsi: 'Ditemukan 4 buah jerat kawat baja yang dipasang di jalur lintasan satwa mamalia besar sekitar 1,2 km dari pos pantau timur.',
        pelaporId: 'usr-1',
        pelaporNama: 'Budi Santoso',
        tanggal: '2026-12-06',
        status: 'Menunggu',
        catatanPetugas: null,
        history: [
          ['Menunggu', '2026-12-06 14:20', 'Menunggu verifikasi petugas lapangan.', null],
        ],
      },
      {
        id: 'rep-3',
        kode: '#003',
        judul: 'Penebangan Liar di Koridor Gajah Sumatra',
        jenis: 'Kerusakan Habitat',
        fotoUrl: makeIllustration('#143D30', '#344E41', '#52B788', 'Lokasi: Pembukaan Lahan Koridor Hutan Lindung', 'forest'),
        lat: -0.451,
        lng: 101.447,
        alamat: 'Hutan Lindung Tesso Nilo, Pelalawan, Riau',
        deskripsi: 'Terjadi pembukaan lahan seluas kurang lebih 2 hektar menggunakan alat berat di area koridor perlintasan gajah Sumatra.',
        pelaporId: 'usr-2',
        pelaporNama: 'Siti Rahmawati',
        tanggal: '2026-12-02',
        status: 'Selesai',
        catatanPetugas: 'Tim gabungan polisi kehutanan telah mengamankan lokasi, memasang garis batas, dan menindak pelaku.',
        history: [
          ['Menunggu', '2026-12-02 09:00', null, null],
          ['Diproses', '2026-12-02 13:30', 'Patroli gabungan menuju Tesso Nilo.', 'Dewi Lestari'],
          ['Selesai', '2026-12-04 16:45', 'Lokasi telah diamankan dan laporan berita acara selesai disusun.', 'Dewi Lestari'],
        ],
      },
      {
        id: 'rep-4',
        kode: '#004',
        judul: 'Penampakan Harimau Sumatra di Pinggir Sungai',
        jenis: 'Konflik Satwa',
        fotoUrl: makeIllustration('#1B4D3E', '#2D6A4F', '#E76F51', 'Jejak & Pemantauan: Harimau Sumatra (Panthera tigris sumatrae)', 'tiger'),
        lat: -2.135,
        lng: 101.489,
        alamat: 'Desa Lempur, Sekitar TN Kerinci Seblat, Jambi',
        deskripsi: 'Warga menemukan jejak kaki harimau baru di tepi sungai dekat area persawahan pada pagi hari. Tidak ada korban ternak, namun warga khawatir.',
        pelaporId: 'usr-1',
        pelaporNama: 'Budi Santoso',
        tanggal: '2026-12-01',
        status: 'Selesai',
        catatanPetugas: 'Pemasangan kamera jebak dan sosialisasi mitigasi konflik satwa kepada warga desa telah dilakukan.',
        history: [
          ['Menunggu', '2026-12-01 07:30', null, null],
          ['Diproses', '2026-12-01 09:10', 'Tim mitigasi konflik satwa bergerak ke Desa Lempur.', 'Raka Pratama'],
          ['Selesai', '2026-12-03 15:00', 'Satwa telah kembali masuk ke zona inti hutan.', 'Raka Pratama'],
        ],
      },
      {
        id: 'rep-5',
        kode: '#005',
        judul: 'Dugaan Perdagangan Burung Rangkong Gading',
        jenis: 'Perdagangan Satwa',
        fotoUrl: makeIllustration('#0F2E24', '#1B4D3E', '#F4A261', 'Bukti Laporan: Rangkong Gading (Rhinoplax vigil)', 'hornbill'),
        lat: -0.026,
        lng: 109.342,
        alamat: 'Kawasan Pasar Flamboyan, Pontianak, Kalimantan Barat',
        deskripsi: 'Terdapat penawaran jual beli paruh dan satwa rangkong secara sembunyi-sembunyi melalui pesan berantai di sekitar area pasar.',
        pelaporId: 'usr-2',
        pelaporNama: 'Siti Rahmawati',
        tanggal: '2026-11-29',
        status: 'Ditolak',
        catatanPetugas: 'Bukti foto tidak sesuai lokasi dan tidak menyertakan tangkapan layar atau identitas sumber yang dapat diverifikasi.',
        history: [
          ['Menunggu', '2026-11-29 11:05', null, null],
          ['Ditolak', '2026-11-30 09:20', 'Foto tidak valid / bukan bukti kejadian langsung. Silakan kirim ulang dengan bukti lebih jelas.', 'Dewi Lestari'],
        ],
      },
      {
        id: 'rep-6',
        kode: '#006',
        judul: 'Kawanan Gajah Melintas di Dekat Jalan Lintas',
        jenis: 'Satwa Dilindungi',
        fotoUrl: makeIllustration('#1E3F35', '#2D6A4F', '#84A98C', 'Pemantauan: Gajah Sumatra (Elephas maximus sumatranus)', 'elephant'),
        lat: -5.012,
        lng: 105.775,
        alamat: 'Perbatasan TN Way Kambas, Lampung Timur',
        deskripsi: 'Sekitar 6 ekor gajah Sumatra terpantau berjalan di dekat batas desa pada sore hari. Mohon pengawasan agar tidak masuk ke kebun jagung warga.',
        pelaporId: 'usr-1',
        pelaporNama: 'Budi Santoso',
        tanggal: '2026-12-06',
        status: 'Menunggu',
        catatanPetugas: null,
        history: [
          ['Menunggu', '2026-12-06 17:45', 'Laporan baru masuk.', null],
        ],
      },
    ];

    for (const r of seedReports) {
      insertReport.run(
        r.id,
        r.kode,
        r.judul,
        r.jenis,
        r.fotoUrl,
        r.lat,
        r.lng,
        r.alamat,
        r.deskripsi,
        r.pelaporId,
        r.pelaporNama,
        r.tanggal,
        r.status,
        r.catatanPetugas
      );
      for (const h of r.history) {
        insertHistory.run(r.id, h[0], h[1], h[2], h[3]);
      }
    }
  }

  const articleCount = db.prepare('SELECT COUNT(*) AS count FROM articles').get().count;
  if (articleCount === 0) {
    const insertArticle = db.prepare(`
      INSERT INTO articles (id, judul, kategori, tanggal, penulis, gambar_url, ringkasan, paragraf_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const seedArticles = [
      [
        'art-1',
        'Mengenal Orangutan Kalimantan & Status Perlindungannya',
        'Primata Terancam',
        '28 November 2026',
        'Tim Konservasi RimbiWatch',
        makeIllustration('#1B4332', '#2D6A4F', '#D97706', 'Orangutan Kalimantan — Pongo pygmaeus', 'orangutan'),
        'Orangutan Kalimantan berstatus Kritis (Critically Endangered) akibat menyusutnya hutan hujan tropis dan konflik ruang hidup.',
        JSON.stringify([
          'Orangutan Kalimantan (Pongo pygmaeus) merupakan satu-satunya kera besar yang hidup di Asia, tepatnya di Pulau Kalimantan dan Sumatra. Satwa ini memegang peranan ekologis penting sebagai penyebar biji alami yang menjaga regenerasi hutan hujan tropis.',
          'Ancaman utama bagi kelangsungan hidup orangutan meliputi alih fungsi lahan hutan, kebakaran hutan, serta perburuan dan perdagangan ilegal. Ketika habitatnya terfragmentasi, orangutan kerap masuk ke area perkebunan atau permukiman untuk mencari makan.',
          'Jika Anda melihat orangutan dalam kondisi terluka, terisolasi, atau dipelihara secara ilegal, segera buat laporan melalui RimbiWatch dengan melampirkan foto dan titik lokasi agar tim BKSDA dapat melakukan evakuasi aman.',
        ]),
      ],
      [
        'art-2',
        'Langkah Aman Saat Menemukan Jejak Harimau Sumatra',
        'Mitigasi Konflik',
        '22 November 2026',
        'Drh. Ratna Sari',
        makeIllustration('#143D30', '#264653', '#E76F51', 'Harimau Sumatra — Panthera tigris sumatrae', 'tiger'),
        'Panduan praktis bagi masyarakat sekitar kawasan hutan dalam merespons tanda keberadaan harimau tanpa membahayakan satwa maupun warga.',
        JSON.stringify([
          'Harimau Sumatra adalah subspesies harimau terakhir yang masih bertahan di Indonesia. Populasinya diperkirakan kurang dari 600 individu di alam liar dan dilindungi penuh oleh undang-undang.',
          'Apabila masyarakat menemukan jejak kaki, cakaran pohon, atau tanda keberadaan harimau di sekitar desa, hindari tindakan memburu atau memasang jerat. Amankan ternak ke dalam kandang tertutup pada malam hari dan hindari beraktivitas sendirian di tepi hutan saat fajar atau senja.',
          'Laporkan segera lokasi temuan jejak melalui fitur Buat Laporan agar petugas dapat memasang kamera pemantau dan menggiring satwa kembali ke zona inti hutan.',
        ]),
      ],
      [
        'art-3',
        'Badak Jawa: Penjaga Senyap Taman Nasional Ujung Kulon',
        'Satwa Endemik',
        '15 November 2026',
        'Balai Konservasi Nusantara',
        makeIllustration('#1B4D3E', '#344E41', '#A3B18A', 'Badak Jawa — Rhinoceros sondaicus', 'rhino'),
        'Menjaga habitat terakhir Badak Jawa di Ujung Kulon dari ancaman perburuan, penyakit, dan tanaman invasif.',
        JSON.stringify([
          'Badak Jawa (Rhinoceros sondaicus) adalah salah satu mamalia paling langka di dunia. Seluruh populasi liarnya yang tersisa saat ini hanya berada di Semenanjung Ujung Kulon, Banten.',
          'Selain ancaman perburuan cula, kelestarian Badak Jawa juga dipengaruhi oleh menyempitnya ketersediaan pakan akibat tumbuhnya spesies tumbuhan invasif seperti langkap (Arenga obtusifolia) yang menutupi lantai hutan.',
          'Partisipasi aktif masyarakat pesisir dan pelapor digital sangat membantu petugas dalam memantau aktivitas mencurigakan di sekitar zona penyangga taman nasional.',
        ]),
      ],
      [
        'art-4',
        'Pentingnya Koridor Alami bagi Gajah Sumatra',
        'Ekologi Hutan',
        '09 November 2026',
        'Raka Pratama',
        makeIllustration('#1E3F35', '#2D6A4F', '#84A98C', 'Koridor Alami Gajah Sumatra', 'elephant'),
        'Mengapa menjaga jalur jelajah gajah tetap tersambung dapat mencegah konflik satwa dan kerusakan lahan pertanian.',
        JSON.stringify([
          'Gajah Sumatra hidup secara berkelompok dan memiliki daya ingat geografis yang kuat terhadap jalur migrasi tradisional mereka dari satu kawasan hutan ke kawasan lainnya.',
          'Ketika koridor hutan terputus oleh jalan atau pembukaan lahan ilegal, kawanan gajah tidak memiliki pilihan selain melintasi area budidaya manusia. Hal ini memicu konflik yang merugikan kedua belah pihak.',
          'Pelaporan dini terhadap pembukaan lahan ilegal atau penebangan liar di koridor satwa membantu otoritas kehutanan mengambil tindakan pencegahan lebih cepat.',
        ]),
      ],
      [
        'art-5',
        'Rangkong Gading: Petani Hutan yang Terancam Punah',
        'Burung Dilindungi',
        '02 November 2026',
        'Tim Edukasi RimbiWatch',
        makeIllustration('#0F2E24', '#1B4D3E', '#F4A261', 'Rangkong Gading — Rhinoplax vigil', 'hornbill'),
        'Mengenal peran vital burung rangkong dalam regenerasi pohon hutan hujan dan upaya menghentikan perburuan paruhnya.',
        JSON.stringify([
          'Rangkong Gading dikenal sebagai "petani hutan" karena kemampuannya terbang jauh sambil menyebarkan biji buah-buahan hutan berukuran besar yang tidak dapat ditelan burung lain.',
          'Sayangnya, balung (casque) padat di atas paruh Rangkong Gading kerap diburu untuk perdagangan ilegal. Penurunan populasi rangkong berdampak langsung pada kesehatan jangka panjang hutan tropis Indonesia.',
          'Masyarakat dapat berperan dengan menolak membeli produk satwa liar dan melaporkan indikasi perburuan atau perdagangan satwa dilindungi.',
        ]),
      ],
      [
        'art-6',
        'Cara Mengidentifikasi & Melaporkan Perambahan Hutan',
        'Panduan Pelapor',
        '25 Oktober 2026',
        'Dewi Lestari',
        makeIllustration('#143D30', '#1B4332', '#52B788', 'Perlindungan Kawasan Hutan Konservasi', 'river'),
        'Panduan menyusun laporan kerusakan habitat yang akurat, aman, dan mudah diverifikasi oleh petugas lapangan.',
        JSON.stringify([
          'Laporan masyarakat yang lengkap akan mempercepat proses verifikasi dan respons petugas di lapangan. Pastikan Anda memprioritaskan keselamatan diri saat mengambil dokumentasi.',
          'Sertakan foto yang memperlihatkan kondisi sekitar secara jelas, tandai koordinat lokasi pada peta, serta tuliskan patokan geografis seperti nama sungai, desa terdekat, atau jalur pendakian.',
          'Setelah laporan dikirim, Anda dapat memantau perkembangannya secara real-time di halaman Riwayat Laporan hingga statusnya berubah menjadi Diproses dan Selesai.',
        ]),
      ],
    ];

    for (const a of seedArticles) insertArticle.run(...a);
  }
}
