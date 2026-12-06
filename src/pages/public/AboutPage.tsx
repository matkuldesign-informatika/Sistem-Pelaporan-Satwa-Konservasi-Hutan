import React from 'react';
import { Mail, Share2 } from 'lucide-react';
import { Navbar } from '../../components/Navbar';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="pb-4 border-b border-[#DCE2DC]">
              <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#11241B]">
                Tentang kami
              </h1>
              <p className="text-sm text-[#4C5F54] mt-1.5">
                Latar belakang dan tujuan sistem pelaporan satwa &amp; konservasi hutan.
              </p>
            </div>

            <div className="bg-white rounded-lg border border-[#DCE2DC] p-6 space-y-2">
              <h2 className="font-semibold text-base text-[#11241B]">Misi</h2>
              <p className="text-sm text-[#4C5F54] leading-relaxed">
                Menghubungkan masyarakat sekitar kawasan hutan dengan petugas konservasi melalui
                pelaporan digital yang akurat, cepat, dan transparan untuk menyelamatkan satwa
                liar serta menjaga keutuhan ekosistem hutan Indonesia.
              </p>
            </div>

            <div className="bg-white rounded-lg border border-[#DCE2DC] p-6 space-y-2">
              <h2 className="font-semibold text-base text-[#11241B]">Cara kerja</h2>
              <p className="text-sm text-[#4C5F54] leading-relaxed">
                Pelapor mengunggah bukti foto, memilih titik koordinat pada peta, dan mengirim
                laporan. Petugas lapangan memverifikasi data melalui dashboard terpusat,
                memetakan sebaran laporan, serta memperbarui status penanganan secara berkala
                agar dapat dipantau langsung oleh pelapor.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-[#DCE2DC] bg-white">
              <svg
                viewBox="0 0 640 420"
                className="w-full h-auto block"
                role="img"
                aria-label="Ilustrasi Konservasi Hutan"
              >
                <defs>
                  <linearGradient id="aboutGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1B4D3E" />
                    <stop offset="100%" stopColor="#40916C" />
                  </linearGradient>
                </defs>
                <rect width="640" height="420" fill="url(#aboutGrad)" />
                <circle cx="120" cy="95" r="46" fill="#FFFFFF" opacity="0.12" />
                <path d="M0 330 Q180 260 340 300 T640 280 L640 420 L0 420 Z" fill="#143D30" />
                <polygon points="170,335 230,145 290,335" fill="#52B788" opacity="0.8" />
                <polygon points="270,340 345,115 420,340" fill="#2D6A4F" />
                <polygon points="390,335 455,165 520,335" fill="#74C69D" opacity="0.7" />
              </svg>
            </div>
          </div>
        </div>

        <div className="border-t border-[#DCE2DC] pt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-[#11241B]">
          <div className="flex items-center gap-2 font-semibold">
            <span>Kontak</span>
            <span className="text-[#4C5F54]">&middot;</span>
            <span className="inline-flex items-center gap-1.5 font-normal text-[#4C5F54]">
              <Mail className="w-4 h-4 text-[#16382C]" />
              konservasi@rimbiwatch.id
            </span>
          </div>
          <div className="inline-flex items-center gap-2 text-[#4C5F54]">
            <Share2 className="w-4 h-4 text-[#16382C]" />
            <span>@rimbiwatch.id</span>
          </div>
        </div>
      </main>
    </div>
  );
};
