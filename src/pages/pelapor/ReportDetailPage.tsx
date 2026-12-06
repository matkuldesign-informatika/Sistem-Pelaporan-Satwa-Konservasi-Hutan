import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Circle } from 'lucide-react';
import { InteractiveMap } from '../../components/InteractiveMap';
import { Navbar } from '../../components/Navbar';
import { StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';

export const ReportDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { reports } = useApp();

  const report = reports.find((r) => r.id === id);

  if (!report) {
    return (
      <div className="min-h-screen flex flex-col bg-[#F6F8F6]">
        <Navbar />
        <main className="flex-1 max-w-4xl mx-auto px-4 py-12 text-center space-y-4">
          <p className="text-sm text-[#5A7265]">Laporan tidak ditemukan.</p>
          <Link
            to="/riwayat"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4D3E] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Riwayat
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F6]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        <Link
          to="/riwayat"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A7265] hover:text-[#1B4D3E]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Riwayat / Detail Laporan
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#17261E]">
              {report.judul}
            </h1>
            <p className="text-xs text-[#5A7265] mt-1">
              {report.kode} &middot; {report.jenis} &middot; {report.tanggal}
            </p>
          </div>
          <StatusBadge status={report.status} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Foto + Deskripsi */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-[#D4E0D7] bg-white">
              <img
                src={report.fotoUrl}
                alt={report.judul}
                className="w-full aspect-video object-cover"
              />
            </div>

            <div className="bg-white rounded-2xl border border-[#D4E0D7] p-5 space-y-1.5">
              <h2 className="text-sm font-bold text-[#17261E]">Deskripsi</h2>
              <p className="text-sm text-[#4A5D52] leading-relaxed">
                {report.deskripsi}
              </p>
            </div>
          </div>

          {/* Right: Peta lokasi + Riwayat status */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2">
              <InteractiveMap
                center={[report.lokasi.lat, report.lokasi.lng]}
                zoom={10}
                heightClass="h-56"
                selectedPosition={[report.lokasi.lat, report.lokasi.lng]}
              />
              <p className="text-xs text-[#5A7265]">{report.lokasi.alamat}</p>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-base font-bold text-[#17261E]">Riwayat status</h2>
              <div className="bg-white rounded-2xl border border-[#D4E0D7] p-5 space-y-4">
                {report.riwayatStatus.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-semibold text-[#17261E]">
                        {step.status}{' '}
                        <span className="font-normal text-xs text-[#5A7265]">
                          &middot; {step.tanggal}
                        </span>
                      </p>
                      {step.catatan && (
                        <p className="text-xs text-[#4A5D52] mt-0.5">{step.catatan}</p>
                      )}
                    </div>
                  </div>
                ))}

                {report.status !== 'Selesai' && report.status !== 'Ditolak' && (
                  <div className="flex items-center gap-3 text-[#8FA397]">
                    <Circle className="w-4 h-4 shrink-0" />
                    <span className="text-sm">Selesai</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
