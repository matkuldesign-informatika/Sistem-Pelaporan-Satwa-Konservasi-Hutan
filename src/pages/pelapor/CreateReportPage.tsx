import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Crosshair, ImagePlus, Sparkles } from 'lucide-react';
import { InteractiveMap } from '../../components/InteractiveMap';
import { Navbar } from '../../components/Navbar';
import { useApp } from '../../context/AppContext';
import { INITIAL_REPORTS } from '../../data/seedData';
import { ReportType } from '../../types';

const REPORT_TYPES: ReportType[] = [
  'Satwa Terluka',
  'Satwa Dilindungi',
  'Perburuan Liar',
  'Perdagangan Satwa',
  'Kerusakan Habitat',
  'Konflik Satwa',
];

export const CreateReportPage: React.FC = () => {
  const { draftReport, setDraftReport, resetDraftReport } = useApp();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [geoMsg, setGeoMsg] = useState('');

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraftReport((prev) => ({ ...prev, fotoUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUseSamplePhoto = () => {
    setDraftReport((prev) => ({
      ...prev,
      fotoUrl: INITIAL_REPORTS[0].fotoUrl,
    }));
  };

  const handleUseMyLocation = () => {
    setGeoMsg('');
    if (!navigator.geolocation) {
      setDraftReport((prev) => ({
        ...prev,
        lat: -1.832,
        lng: 113.921,
        alamat: prev.alamat || 'Kawasan Hutan Tumbang Nusa, Kalimantan Tengah',
      }));
      setGeoMsg('Geolokasi browser tidak tersedia. Menggunakan koordinat contoh kawasan hutan.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(5));
        const lng = Number(pos.coords.longitude.toFixed(5));
        setDraftReport((prev) => ({
          ...prev,
          lat,
          lng,
          alamat: prev.alamat || `Koordinat GPS (${lat}, ${lng})`,
        }));
        setGeoMsg(`Lokasi terdeteksi: ${lat}, ${lng}`);
      },
      () => {
        setDraftReport((prev) => ({
          ...prev,
          lat: -1.832,
          lng: 113.921,
          alamat: prev.alamat || 'Kawasan Hutan Tumbang Nusa, Kalimantan Tengah',
        }));
        setGeoMsg('Izin lokasi ditolak. Menggunakan koordinat contoh kawasan hutan.');
      },
      { timeout: 5000 }
    );
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!draftReport.jenis) {
      setError('Silakan pilih jenis laporan terlebih dahulu.');
      return;
    }
    if (!draftReport.fotoUrl) {
      setError('Mohon unggah foto bukti atau gunakan foto contoh untuk melanjutkan.');
      return;
    }
    if (!draftReport.alamat.trim()) {
      setError('Mohon isi alamat atau patokan lokasi kejadian.');
      return;
    }
    if (!draftReport.deskripsi.trim()) {
      setError('Mohon lengkapi deskripsi kejadian.');
      return;
    }

    navigate('/lapor/cek');
  };

  const handleCancel = () => {
    resetDraftReport();
    navigate('/riwayat');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F6]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#17261E]">Buat Laporan</h1>
          <p className="text-sm text-[#5A7265] mt-1">
            Lengkapi jenis laporan, foto bukti, lokasi peta, dan deskripsi kejadian.
          </p>
        </div>

        {error && (
          <div className="mb-6 flex items-start gap-2 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleNext} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Jenis, Foto, Deskripsi */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <label className="block text-xs font-semibold text-[#17261E] mb-1.5">
                Jenis laporan
              </label>
              <select
                value={draftReport.jenis}
                onChange={(e) =>
                  setDraftReport((prev) => ({
                    ...prev,
                    jenis: e.target.value as ReportType | '',
                  }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C8DBD0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
              >
                <option value="">Pilih jenis laporan...</option>
                {REPORT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-[#17261E]">
                  Foto bukti kejadian
                </label>
                <button
                  type="button"
                  onClick={handleUseSamplePhoto}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4D3E] hover:underline cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Gunakan foto contoh
                </button>
              </div>

              <label className="block rounded-2xl border-2 border-dashed border-[#B8CCC0] bg-white hover:border-[#1B4D3E] transition-colors cursor-pointer overflow-hidden">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="sr-only"
                />
                {draftReport.fotoUrl ? (
                  <div className="relative aspect-video bg-[#E8EFE9]">
                    <img
                      src={draftReport.fotoUrl}
                      alt="Preview bukti"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-white/90 text-xs font-semibold text-[#17261E] shadow-sm">
                      Ganti foto
                    </span>
                  </div>
                ) : (
                  <div className="h-52 flex flex-col items-center justify-center gap-2 text-[#5A7265]">
                    <ImagePlus className="w-8 h-8 text-[#1B4D3E]" />
                    <span className="text-sm font-semibold text-[#17261E]">
                      + Upload foto
                    </span>
                    <span className="text-xs">PNG, JPG atau WEBP</span>
                  </div>
                )}
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#17261E] mb-1.5">
                Deskripsi kejadian
              </label>
              <textarea
                rows={5}
                placeholder="Jelaskan kondisi satwa atau kejadian di lokasi..."
                value={draftReport.deskripsi}
                onChange={(e) =>
                  setDraftReport((prev) => ({ ...prev, deskripsi: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C8DBD0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
              />
            </div>
          </div>

          {/* Right Column: Peta, Gunakan lokasi saya, Alamat, Buttons */}
          <div className="lg:col-span-6 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-[#17261E]">
                  Peta: pilih lokasi (klik pada peta)
                </label>
                <span className="text-[11px] font-mono text-[#5A7265]">
                  {draftReport.lat.toFixed(4)}, {draftReport.lng.toFixed(4)}
                </span>
              </div>
              <InteractiveMap
                pickerMode
                center={[draftReport.lat, draftReport.lng]}
                zoom={6}
                heightClass="h-72"
                selectedPosition={[draftReport.lat, draftReport.lng]}
                onPickPosition={(lat, lng) =>
                  setDraftReport((prev) => ({ ...prev, lat, lng }))
                }
              />
            </div>

            <button
              type="button"
              onClick={handleUseMyLocation}
              className="w-full py-2.5 px-4 rounded-xl bg-white border border-[#17261E] text-[#17261E] font-semibold text-sm hover:bg-[#EDF3EF] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Crosshair className="w-4 h-4 text-[#1B4D3E]" />
              Gunakan lokasi saya
            </button>

            {geoMsg && <p className="text-xs text-[#1B4D3E] font-medium">{geoMsg}</p>}

            <div>
              <label className="block text-xs font-semibold text-[#17261E] mb-1.5">
                Alamat / patokan lokasi
              </label>
              <input
                type="text"
                placeholder="Contoh: Desa Tumbang Nusa, dekat tepi sungai..."
                value={draftReport.alamat}
                onChange={(e) =>
                  setDraftReport((prev) => ({ ...prev, alamat: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C8DBD0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={handleCancel}
                className="px-5 py-2.5 rounded-xl border border-[#17261E] bg-white text-[#17261E] font-semibold text-sm hover:bg-[#F4F7F4] transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#1B4D3E] text-white font-semibold text-sm hover:bg-[#143D30] transition-colors shadow-sm cursor-pointer"
              >
                Lanjut: Cek Laporan
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};
