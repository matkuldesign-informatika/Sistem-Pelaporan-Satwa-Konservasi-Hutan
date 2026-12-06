import React from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import { useApp } from '../../context/AppContext';

export const ReviewReportPage: React.FC = () => {
  const { draftReport, submitDraftReport } = useApp();
  const navigate = useNavigate();

  if (!draftReport.jenis || !draftReport.alamat) {
    return <Navigate to="/lapor" replace />;
  }

  const handleSubmit = async () => {
    const created = await submitDraftReport();
    if (created) {
      navigate(`/riwayat/${created.id}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F6]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#17261E]">
            Periksa sebelum kirim
          </h1>
          <p className="text-sm text-[#5A7265] mt-1">
            Pastikan foto, jenis laporan, lokasi, dan deskripsi sudah sesuai sebelum dikirim.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Foto */}
          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#D4E0D7] bg-white shadow-xs">
            <img
              src={draftReport.fotoUrl}
              alt="Foto bukti laporan"
              className="w-full aspect-video object-cover"
            />
          </div>

          {/* Right: Summary cards matching D05 */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white rounded-2xl border border-[#D4E0D7] p-4">
              <p className="text-xs font-bold text-[#17261E]">Jenis</p>
              <p className="text-sm text-[#4A5D52] mt-1">{draftReport.jenis}</p>
            </div>

            <div className="bg-white rounded-2xl border border-[#D4E0D7] p-4">
              <p className="text-xs font-bold text-[#17261E]">Lokasi</p>
              <p className="text-sm text-[#4A5D52] mt-1">{draftReport.alamat}</p>
              <p className="text-xs font-mono text-[#5A7265] mt-1">
                Koordinat: {draftReport.lat.toFixed(5)}, {draftReport.lng.toFixed(5)}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#D4E0D7] p-4">
              <p className="text-xs font-bold text-[#17261E]">Deskripsi</p>
              <p className="text-sm text-[#4A5D52] mt-1 leading-relaxed">
                {draftReport.deskripsi}
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Link
                to="/lapor"
                className="px-5 py-2.5 rounded-xl border border-[#17261E] bg-white text-[#17261E] font-semibold text-sm hover:bg-[#F4F7F4] transition-colors"
              >
                Ubah Data
              </Link>
              <button
                type="button"
                onClick={handleSubmit}
                className="px-6 py-2.5 rounded-xl bg-[#1B4D3E] text-white font-semibold text-sm hover:bg-[#143D30] transition-colors shadow-sm cursor-pointer"
              >
                Kirim Laporan
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
