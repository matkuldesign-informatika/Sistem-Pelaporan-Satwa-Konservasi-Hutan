import React from 'react';
import { Link } from 'react-router-dom';
import { SidebarLayout } from '../../components/SidebarLayout';
import { StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { ReportStatus } from '../../types';

const STAT_CARDS: Array<{ label: ReportStatus; dotClass: string; surfaceClass: string }> = [
  {
    label: 'Menunggu',
    dotClass: 'bg-amber-500',
    surfaceClass: 'bg-amber-50/40 border-amber-200',
  },
  {
    label: 'Diproses',
    dotClass: 'bg-sky-600',
    surfaceClass: 'bg-sky-50/40 border-sky-200',
  },
  {
    label: 'Selesai',
    dotClass: 'bg-[#1B4D3E]',
    surfaceClass: 'bg-emerald-50/40 border-[#C8DBD0]',
  },
  {
    label: 'Ditolak',
    dotClass: 'bg-red-600',
    surfaceClass: 'bg-red-50/40 border-red-200',
  },
];

export const PetugasDashboardPage: React.FC = () => {
  const { reports } = useApp();

  const countByStatus = (status: ReportStatus) =>
    String(reports.filter((r) => r.status === status).length).padStart(2, '0');

  const latestReports = reports.slice(0, 6);

  return (
    <SidebarLayout role="petugas">
      <div className="space-y-7">
        <div className="border-b border-[#DCE2DC] pb-4">
          <h1 className="font-editorial text-3xl font-medium tracking-[-0.02em] text-[#11241B]">
            Dashboard Petugas
          </h1>
          <p className="text-sm text-[#4C5F54] mt-1">
            Ringkasan status laporan masuk dan tindak lanjut lapangan.
          </p>
        </div>

        {/* 4 Stat Cards (full border + semantic tint, no one-sided bar) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STAT_CARDS.map((card) => (
            <div
              key={card.label}
              className={`rounded-lg border p-5 ${card.surfaceClass}`}
            >
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${card.dotClass}`} />
                <p className="text-xs font-semibold text-[#4C5F54]">{card.label}</p>
              </div>
              <p className="font-editorial text-3xl font-medium text-[#11241B] mt-2 tabular-nums">
                {countByStatus(card.label)}
              </p>
            </div>
          ))}
        </div>

        {/* Laporan terbaru table */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#17261E]">Laporan terbaru</h2>
            <Link
              to="/petugas/laporan"
              className="text-xs font-semibold text-[#1B4D3E] hover:underline"
            >
              Lihat semua &rarr;
            </Link>
          </div>

          <div className="bg-white rounded-2xl border border-[#D4E0D7] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#EDF2EE] border-b border-[#D4E0D7] text-xs font-bold text-[#17261E]">
                    <th className="py-3 px-4">Judul</th>
                    <th className="py-3 px-4">Jenis</th>
                    <th className="py-3 px-4">Tanggal</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4ECE6]">
                  {latestReports.map((rep) => (
                    <tr key={rep.id} className="hover:bg-[#F9FBF9] transition-colors">
                      <td className="py-3 px-4 font-medium text-[#17261E]">
                        {rep.judul}
                      </td>
                      <td className="py-3 px-4 text-[#4A5D52]">{rep.jenis}</td>
                      <td className="py-3 px-4 text-[#5A7265] tabular-nums">{rep.tanggal}</td>
                      <td className="py-3 px-4">
                        <StatusBadge status={rep.status} />
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Link
                          to={`/petugas/laporan/${rep.id}`}
                          className="text-xs font-semibold text-[#1B4D3E] hover:underline"
                        >
                          Lihat
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </SidebarLayout>
  );
};
