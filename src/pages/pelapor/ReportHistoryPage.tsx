import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Plus, Search } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { ReportStatus, ReportType } from '../../types';

const STATUS_OPTIONS: Array<'Semua' | ReportStatus> = [
  'Semua',
  'Menunggu',
  'Diproses',
  'Selesai',
  'Ditolak',
];

const TYPE_OPTIONS: Array<'Semua' | ReportType> = [
  'Semua',
  'Satwa Terluka',
  'Satwa Dilindungi',
  'Perburuan Liar',
  'Perdagangan Satwa',
  'Kerusakan Habitat',
  'Konflik Satwa',
];

const PAGE_SIZE = 4;

export const ReportHistoryPage: React.FC = () => {
  const { reports, currentUser } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | ReportStatus>('Semua');
  const [typeFilter, setTypeFilter] = useState<'Semua' | ReportType>('Semua');
  const [page, setPage] = useState(1);

  const myReports = useMemo(() => {
    const owned = reports.filter((r) => r.pelaporId === currentUser?.id);
    // If a newly registered user has 0 reports, show only theirs (empty state)
    return owned.filter((r) => {
      const matchQuery =
        r.judul.toLowerCase().includes(search.trim().toLowerCase()) ||
        r.lokasi.alamat.toLowerCase().includes(search.trim().toLowerCase());
      const matchStatus = statusFilter === 'Semua' || r.status === statusFilter;
      const matchType = typeFilter === 'Semua' || r.jenis === typeFilter;
      return matchQuery && matchStatus && matchType;
    });
  }, [reports, currentUser, search, statusFilter, typeFilter]);

  const totalPages = Math.max(1, Math.ceil(myReports.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = myReports.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE2DC] pb-4">
          <div>
            <h1 className="font-editorial text-3xl font-medium text-[#11241B]">
              Riwayat Laporan
            </h1>
            <p className="text-sm text-[#4C5F54] mt-1">
              Pantau status verifikasi dan tindak lanjut laporan yang Anda kirim.
            </p>
          </div>

          <Link
            to="/lapor"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-[#16382C] text-[#F8F7F3] font-semibold text-sm hover:bg-[#1F4E3D] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Buat Laporan
          </Link>
        </div>

        {/* Filter Bar matching D06 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#5A7265] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari laporan"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#C8DBD0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as 'Semua' | ReportStatus);
              setPage(1);
            }}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C8DBD0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                Status: {s}
              </option>
            ))}
          </select>

          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value as 'Semua' | ReportType);
              setPage(1);
            }}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C8DBD0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
          >
            {TYPE_OPTIONS.map((t) => (
              <option key={t} value={t}>
                Jenis: {t}
              </option>
            ))}
          </select>
        </div>

        {/* Report Rows */}
        {paginated.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#D4E0D7] p-10 text-center space-y-3">
            <p className="text-sm text-[#5A7265]">
              Belum ada laporan yang sesuai dengan filter saat ini.
            </p>
            <Link
              to="/lapor"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1B4D3E] text-white text-xs font-semibold"
            >
              <Plus className="w-4 h-4" />
              Buat Laporan Pertama
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {paginated.map((rep) => (
              <div
                key={rep.id}
                className="bg-white rounded-2xl border border-[#D4E0D7] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#1B4D3E] transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={rep.fotoUrl}
                    alt={rep.judul}
                    className="w-24 h-16 rounded-xl object-cover shrink-0 bg-[#E8EFE9] border border-[#D4E0D7]"
                  />
                  <div className="min-w-0">
                    <h2 className="font-bold text-sm sm:text-base text-[#17261E] truncate">
                      {rep.judul}
                    </h2>
                    <p className="text-xs text-[#5A7265] mt-1 truncate">
                      {rep.tanggal} &middot; {rep.jenis} &middot; {rep.lokasi.alamat}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 shrink-0">
                  <StatusBadge status={rep.status} />
                  <Link
                    to={`/riwayat/${rep.id}`}
                    className="px-4 py-1.5 rounded-xl border border-[#17261E] text-xs font-semibold text-[#17261E] hover:bg-[#EDF3EF] transition-colors"
                  >
                    Detail
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center gap-2 pt-2 text-sm text-[#4A5D52]">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="p-1.5 rounded-lg hover:bg-white disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setPage(num)}
              className={`w-7 h-7 rounded-lg text-xs font-semibold cursor-pointer ${
                num === safePage
                  ? 'bg-[#1B4D3E] text-white'
                  : 'hover:bg-white text-[#4A5D52]'
              }`}
            >
              {num}
            </button>
          ))}
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="p-1.5 rounded-lg hover:bg-white disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </main>
    </div>
  );
};
