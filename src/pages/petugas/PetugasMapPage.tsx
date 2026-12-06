import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { InteractiveMap } from '../../components/InteractiveMap';
import { SidebarLayout } from '../../components/SidebarLayout';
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

export const PetugasMapPage: React.FC = () => {
  const { reports } = useApp();
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState<'Semua' | ReportStatus>('Semua');
  const [typeFilter, setTypeFilter] = useState<'Semua' | ReportType>('Semua');
  const [dateFilter, setDateFilter] = useState('');

  const filteredMarkers = useMemo(() => {
    return reports
      .filter((r) => {
        const matchStatus = statusFilter === 'Semua' || r.status === statusFilter;
        const matchType = typeFilter === 'Semua' || r.jenis === typeFilter;
        const matchDate = !dateFilter || r.tanggal === dateFilter;
        return matchStatus && matchType && matchDate;
      })
      .map((r) => ({
        id: r.id,
        lat: r.lokasi.lat,
        lng: r.lokasi.lng,
        title: `${r.kode} — ${r.judul}`,
        subtitle: `${r.jenis} · ${r.lokasi.alamat}`,
        status: r.status,
      }));
  }, [reports, statusFilter, typeFilter, dateFilter]);

  return (
    <SidebarLayout role="petugas">
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#17261E]">
              Peta Laporan
            </h1>
            <p className="text-sm text-[#5A7265] mt-1">
              Sebaran titik laporan satwa &amp; konservasi hutan. Klik titik untuk melihat
              detail.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#1B4D3E] bg-[#E8EFE9] px-3 py-1.5 rounded-full">
            {filteredMarkers.length} titik ditampilkan
          </span>
        </div>

        {/* 3 Filter Dropdowns matching 14_peta_laporan.png */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'Semua' | ReportStatus)}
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
            onChange={(e) => setTypeFilter(e.target.value as 'Semua' | ReportType)}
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
            onChange={(e) => setDateFilter(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C8DBD0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
          />
        </div>

        <InteractiveMap
          center={[-1.5, 108.0]}
          zoom={5}
          heightClass="h-[480px]"
          markers={filteredMarkers}
          onMarkerClick={(reportId) => navigate(`/petugas/laporan/${reportId}`)}
        />

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#4A5D52]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-amber-600 inline-block" /> Menunggu
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-sky-600 inline-block" /> Diproses
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#1B4D3E] inline-block" /> Selesai
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-600 inline-block" /> Ditolak
          </span>
        </div>
      </div>
    </SidebarLayout>
  );
};
