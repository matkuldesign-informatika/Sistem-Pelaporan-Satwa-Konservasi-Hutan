import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { SidebarLayout } from '../../components/SidebarLayout';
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

const PAGE_SIZE = 8;

export const PetugasReportListPage: React.FC = () => {
  const { reports } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | ReportStatus>('Semua');
  const [typeFilter, setTypeFilter] = useState<'Semua' | ReportType>('Semua');
  const [dateFilter, setDateFilter] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return reports.filter((r) => {
      const q = search.trim().toLowerCase();
      const matchQuery =
        !q ||
        r.judul.toLowerCase().includes(q) ||
        r.pelaporNama.toLowerCase().includes(q) ||
        r.kode.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'Semua' || r.status === statusFilter;
      const matchType = typeFilter === 'Semua' || r.jenis === typeFilter;
      const matchDate = !dateFilter || r.tanggal === dateFilter;
      return matchQuery && matchStatus && matchType && matchDate;
    });
  }, [reports, search, statusFilter, typeFilter, dateFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <SidebarLayout role="petugas">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#17261E]">
            Daftar Laporan
          </h1>
          <p className="text-sm text-[#5A7265] mt-1">
            Cari, saring, dan verifikasi laporan yang masuk dari pelapor.
          </p>
        </div>

        {/* 4-column filter bar matching 12_daftar_laporan.png */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-[#C8DBD0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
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

          <input
            type="date"
            value={dateFilter}
            onChange={(e) => {
              setDateFilter(e.target.value);
              setPage(1);
            }}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C8DBD0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
          />
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-[#D4E0D7] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#EDF2EE] border-b border-[#D4E0D7] text-xs font-bold text-[#17261E]">
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Judul</th>
                  <th className="py-3 px-4">Pelapor</th>
                  <th className="py-3 px-4">Tanggal</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4ECE6]">
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-xs text-[#5A7265]">
                      Tidak ada laporan yang cocok dengan filter.
                    </td>
                  </tr>
                ) : (
                  paginated.map((rep) => (
                    <tr key={rep.id} className="hover:bg-[#F9FBF9]">
                      <td className="py-3 px-4 font-mono text-xs text-[#5A7265]">
                        {rep.kode}
                      </td>
                      <td className="py-3 px-4 font-medium text-[#17261E]">
                        {rep.judul}
                      </td>
                      <td className="py-3 px-4 text-[#4A5D52]">{rep.pelaporNama}</td>
                      <td className="py-3 px-4 text-[#5A7265]">{rep.tanggal}</td>
                      <td className="py-3 px-4">
                        <StatusBadge status={rep.status} />
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Link
                          to={`/petugas/laporan/${rep.id}`}
                          className="text-xs font-semibold text-[#1B4D3E] hover:underline"
                        >
                          Detail
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex items-center gap-2 text-sm text-[#4A5D52]">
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
      </div>
    </SidebarLayout>
  );
};
