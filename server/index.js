import express from 'express';
import cors from 'cors';
import { db, hashPassword, initDatabase } from './db.js';

initDatabase();

const app = express();
const PORT = Number(process.env.PORT || 4000);

app.use(cors());
app.use(express.json({ limit: '10mb' }));

function formatUser(row) {
  return {
    id: row.id,
    nama: row.nama,
    email: row.email,
    nomorHp: row.nomor_hp,
    peran: row.peran,
    status: row.status,
    createdAt: row.created_at,
  };
}

function nowFormatted() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

function todayIso() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function loadReports(pelaporId) {
  const rows = pelaporId
    ? db.prepare('SELECT * FROM reports WHERE pelapor_id = ? ORDER BY rowid DESC').all(pelaporId)
    : db.prepare('SELECT * FROM reports ORDER BY rowid DESC').all();

  const historyStmt = db.prepare(
    'SELECT status, tanggal, catatan, petugas_nama FROM report_status_history WHERE report_id = ? ORDER BY id ASC'
  );

  return rows.map((r) => ({
    id: r.id,
    kode: r.kode,
    judul: r.judul,
    jenis: r.jenis,
    fotoUrl: r.foto_url,
    lokasi: {
      lat: r.lat,
      lng: r.lng,
      alamat: r.alamat,
    },
    deskripsi: r.deskripsi,
    pelaporId: r.pelapor_id,
    pelaporNama: r.pelapor_nama,
    tanggal: r.tanggal,
    status: r.status,
    catatanPetugas: r.catatan_petugas || undefined,
    riwayatStatus: historyStmt.all(r.id).map((h) => ({
      status: h.status,
      tanggal: h.tanggal,
      catatan: h.catatan || undefined,
      petugasNama: h.petugas_nama || undefined,
    })),
  }));
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, db: 'sqlite', timestamp: new Date().toISOString() });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email dan password wajib diisi.' });
  }
  const user = db
    .prepare('SELECT * FROM users WHERE lower(email) = lower(?)')
    .get(String(email).trim());

  if (!user || user.password_hash !== hashPassword(String(password))) {
    return res.status(401).json({ error: 'Email atau password tidak sesuai.' });
  }
  if (user.status === 'Nonaktif') {
    return res.status(403).json({
      error: 'Akun Anda berstatus Nonaktif. Hubungi Admin untuk mengaktifkan kembali.',
    });
  }
  res.json({ user: formatUser(user) });
});

app.post('/api/auth/demo', (req, res) => {
  const { role } = req.body || {};
  const user = db
    .prepare("SELECT * FROM users WHERE peran = ? AND status = 'Aktif' LIMIT 1")
    .get(role);
  if (!user) {
    return res.status(404).json({ error: 'Akun demo tidak ditemukan.' });
  }
  res.json({ user: formatUser(user) });
});

app.post('/api/auth/register', (req, res) => {
  const { nama, email, nomorHp, password } = req.body || {};
  if (!nama || !email || !nomorHp || !password) {
    return res.status(400).json({ error: 'Semua kolom wajib diisi.' });
  }
  const normalizedEmail = String(email).trim().toLowerCase();
  const existing = db
    .prepare('SELECT id FROM users WHERE lower(email) = ?')
    .get(normalizedEmail);
  if (existing) {
    return res.status(409).json({
      error: 'Email sudah terdaftar. Silakan gunakan email lain.',
    });
  }

  const id = `usr-${Date.now()}`;
  const createdAt = todayIso();
  db.prepare(`
    INSERT INTO users (id, nama, email, nomor_hp, password_hash, peran, status, created_at)
    VALUES (?, ?, ?, ?, ?, 'pelapor', 'Aktif', ?)
  `).run(
    id,
    String(nama).trim(),
    normalizedEmail,
    String(nomorHp).trim(),
    hashPassword(String(password)),
    createdAt
  );

  const created = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
  res.status(201).json({ user: formatUser(created) });
});

app.get('/api/articles', (_req, res) => {
  const rows = db.prepare('SELECT * FROM articles').all();
  res.json({
    articles: rows.map((a) => ({
      id: a.id,
      judul: a.judul,
      kategori: a.kategori,
      tanggal: a.tanggal,
      penulis: a.penulis,
      gambarUrl: a.gambar_url,
      ringkasan: a.ringkasan,
      paragraf: JSON.parse(a.paragraf_json),
    })),
  });
});

app.get('/api/reports', (req, res) => {
  const pelaporId = req.query.pelaporId ? String(req.query.pelaporId) : undefined;
  res.json({ reports: loadReports(pelaporId) });
});

app.post('/api/reports', (req, res) => {
  const { jenis, fotoUrl, lat, lng, alamat, deskripsi, pelaporId, pelaporNama } =
    req.body || {};

  if (!jenis || !alamat || !deskripsi || !pelaporId || !pelaporNama) {
    return res.status(400).json({ error: 'Data laporan belum lengkap.' });
  }

  const countRow = db.prepare('SELECT COUNT(*) AS count FROM reports').get();
  const kode = `#${String(countRow.count + 1).padStart(3, '0')}`;
  const shortLoc = String(alamat).split(',')[0]?.trim() || 'Kawasan Hutan';
  const judul = `${jenis} di ${shortLoc}`;
  const id = `rep-${Date.now()}`;
  const tanggal = todayIso();

  db.prepare(`
    INSERT INTO reports (id, kode, judul, jenis, foto_url, lat, lng, alamat, deskripsi, pelapor_id, pelapor_nama, tanggal, status, catatan_petugas)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Menunggu', NULL)
  `).run(
    id,
    kode,
    judul,
    jenis,
    fotoUrl || '',
    Number(lat ?? -1.832),
    Number(lng ?? 113.921),
    String(alamat).trim(),
    String(deskripsi).trim(),
    pelaporId,
    pelaporNama,
    tanggal
  );

  db.prepare(`
    INSERT INTO report_status_history (report_id, status, tanggal, catatan, petugas_nama)
    VALUES (?, 'Menunggu', ?, 'Laporan dikirim oleh pelapor dan menunggu verifikasi petugas.', NULL)
  `).run(id, nowFormatted());

  const [created] = loadReports().filter((r) => r.id === id);
  res.status(201).json({ report: created });
});

app.patch('/api/reports/:id/status', (req, res) => {
  const { id } = req.params;
  const { status, catatan, petugasNama } = req.body || {};
  if (!['Menunggu', 'Diproses', 'Selesai', 'Ditolak'].includes(status)) {
    return res.status(400).json({ error: 'Status laporan tidak valid.' });
  }
  if (status === 'Ditolak' && (!catatan || !String(catatan).trim())) {
    return res.status(400).json({ error: 'Alasan penolakan wajib diisi.' });
  }

  const existing = db.prepare('SELECT id FROM reports WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Laporan tidak ditemukan.' });
  }

  const note = catatan ? String(catatan).trim() : null;
  db.prepare(`
    UPDATE reports
    SET status = ?, catatan_petugas = COALESCE(?, catatan_petugas)
    WHERE id = ?
  `).run(status, note, id);

  db.prepare(`
    INSERT INTO report_status_history (report_id, status, tanggal, catatan, petugas_nama)
    VALUES (?, ?, ?, ?, ?)
  `).run(id, status, nowFormatted(), note, petugasNama || 'Petugas Konservasi');

  const [updated] = loadReports().filter((r) => r.id === id);
  res.json({ report: updated });
});

app.get('/api/users', (_req, res) => {
  const rows = db.prepare('SELECT * FROM users ORDER BY created_at DESC').all();
  res.json({ users: rows.map(formatUser) });
});

app.patch('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const { peran, status } = req.body || {};
  if (!['pelapor', 'petugas', 'admin'].includes(peran)) {
    return res.status(400).json({ error: 'Peran tidak valid.' });
  }
  if (!['Aktif', 'Nonaktif'].includes(status)) {
    return res.status(400).json({ error: 'Status akun tidak valid.' });
  }

  const existing = db.prepare('SELECT id FROM users WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Pengguna tidak ditemukan.' });
  }

  db.prepare('UPDATE users SET peran = ?, status = ? WHERE id = ?').run(
    peran,
    status,
    id
  );
  const updated = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
  res.json({ user: formatUser(updated) });
});

app.listen(PORT, () => {
  console.log(`RimbiWatch API running on http://localhost:${PORT}`);
});
