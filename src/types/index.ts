export type UserRole = 'pelapor' | 'petugas' | 'admin';
export type AccountStatus = 'Aktif' | 'Nonaktif';

export interface UserAccount {
  id: string;
  nama: string;
  email: string;
  nomorHp: string;
  password: string;
  peran: UserRole;
  status: AccountStatus;
  createdAt: string;
}

export type ReportType =
  | 'Satwa Terluka'
  | 'Satwa Dilindungi'
  | 'Perburuan Liar'
  | 'Perdagangan Satwa'
  | 'Kerusakan Habitat'
  | 'Konflik Satwa';

export type ReportStatus = 'Menunggu' | 'Diproses' | 'Selesai' | 'Ditolak';

export interface StatusHistoryEntry {
  status: ReportStatus;
  tanggal: string;
  catatan?: string;
  petugasNama?: string;
}

export interface WildlifeReport {
  id: string;
  kode: string;
  judul: string;
  jenis: ReportType;
  fotoUrl: string;
  lokasi: {
    lat: number;
    lng: number;
    alamat: string;
  };
  deskripsi: string;
  pelaporId: string;
  pelaporNama: string;
  tanggal: string;
  status: ReportStatus;
  catatanPetugas?: string;
  riwayatStatus: StatusHistoryEntry[];
}

export interface DraftReport {
  jenis: ReportType | '';
  fotoUrl: string;
  lat: number;
  lng: number;
  alamat: string;
  deskripsi: string;
}

export interface EducationArticle {
  id: string;
  judul: string;
  kategori: string;
  tanggal: string;
  penulis: string;
  gambarUrl: string;
  ringkasan: string;
  paragraf: string[];
}
