import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { InteractiveMap } from '../../components/InteractiveMap';
import { SidebarLayout } from '../../components/SidebarLayout';
import { StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { ReportStatus } from '../../types';

const STATUS_OPTIONS: ReportStatus[] = ['Menunggu', 'Diproses', 'Selesai', 'Ditolak'];

export const PetugasVerifyReportPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { reports, updateReportStatus } = useApp();

  const report = reports.find((r) => r.id === id);

  const [selectedStatus, setSelectedStatus] = useState<ReportStatus>(
    report?.status || 'Menunggu'
  );
  const [catatan, setCatatan] = useState(report?.catatanPetugas || '');
  const [error, setError] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  if (!report) {
    return (
      <SidebarLayout role="petugas">
        <div className="space-y-4">
          <p className="text-sm text-[#5A7265]">Laporan tidak ditemukan.</p>
          <Link
            to="/petugas/laporan"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4D3E] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Daftar Laporan
          </Link>
        </div>
      </SidebarLayout>
    );
  }

  const applyStatus = async (statusToApply: ReportStatus) => {
    setError('');
    setSavedMsg('');

    if (statusToApply === 'Ditolak' && !catatan.trim()) {
      setError('Alasan penolakan wajib diisi sebelum menolak laporan.');
      return;
    }

    await updateReportStatus(report.id, statusToApply, catatan);
    setSelectedStatus(statusToApply);
    setSavedMsg(`Status laporan diperbarui menjadi "${statusToApply}".`);
  };

  return (
    <SidebarLayout role="petugas">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              to="/petugas/laporan"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A7265] hover:text-[#1B4D3E] mb-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Daftar Laporan
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#17261E]">
              Detail &amp; Verifikasi
            </h1>
          </div>
          <StatusBadge status={report.status} />
        </div>

        {error && (
          <div className="flex items-start gap-2 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {savedMsg && (
          <div className="flex items-start gap-2 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-800">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{savedMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Foto, Deskripsi, Info Pelapor */}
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

            <div className="bg-white rounded-2xl border border-[#D4E0D7] px-5 py-3.5 text-xs sm:text-sm text-[#4A5D52]">
              <span className="font-semibold text-[#17261E]">{report.pelaporNama}</span>{' '}
              &middot; {report.tanggal} &middot; {report.jenis}
            </div>
          </div>

          {/* Right: Peta lokasi (khusus petugas) + Verification controls */}
          <div className="lg:col-span-6 space-y-4">
            <div className="space-y-1.5">
              <InteractiveMap
                center={[report.lokasi.lat, report.lokasi.lng]}
                zoom={10}
                heightClass="h-56"
                selectedPosition={[report.lokasi.lat, report.lokasi.lng]}
              />
              <p className="text-xs text-[#5A7265]">
                Peta lokasi (khusus petugas) &middot; {report.lokasi.alamat}
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#17261E] mb-1.5">
                Ubah status
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as ReportStatus)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C8DBD0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#17261E] mb-1.5">
                Catatan / alasan penolakan
              </label>
              <textarea
                rows={4}
                placeholder="Tuliskan catatan tindak lanjut di lapangan atau alasan penolakan..."
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C8DBD0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
              />
            </div>

            {/* Action buttons matching 13_detail_verifikasi.png */}
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => applyStatus('Ditolak')}
                  className="py-2.5 px-4 rounded-xl border border-[#17261E] bg-white text-[#17261E] font-semibold text-sm hover:bg-red-50 hover:border-red-700 hover:text-red-700 transition-colors cursor-pointer"
                >
                  Tolak
                </button>
                <button
                  type="button"
                  onClick={() => applyStatus('Diproses')}
                  className="py-2.5 px-4 rounded-xl bg-[#1B4D3E] text-white font-semibold text-sm hover:bg-[#143D30] transition-colors cursor-pointer"
                >
                  Verifikasi
                </button>
              </div>
              <button
                type="button"
                onClick={() => applyStatus(selectedStatus)}
                className="w-full py-2.5 px-4 rounded-xl border border-[#17261E] bg-white text-[#17261E] font-semibold text-sm hover:bg-[#EDF3EF] transition-colors cursor-pointer"
              >
                Simpan Status
              </button>
            </div>
          </div>
        </div>
      </div>
    </SidebarLayout>
  );
};
