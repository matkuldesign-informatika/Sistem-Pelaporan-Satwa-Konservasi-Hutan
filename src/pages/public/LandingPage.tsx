import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, FilePlus2 } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { useApp } from '../../context/AppContext';

export const LandingPage: React.FC = () => {
  const { currentUser, articles, reports } = useApp();
  const navigate = useNavigate();

  const handleReportClick = () => {
    if (currentUser?.peran === 'pelapor') {
      navigate('/lapor');
    } else if (currentUser?.peran === 'petugas') {
      navigate('/petugas');
    } else if (currentUser?.peran === 'admin') {
      navigate('/admin/pengguna');
    } else {
      navigate('/login?next=/lapor');
    }
  };

  const featuredArticles = articles.slice(0, 4);
  const activeReportsCount = reports.length;
  const resolvedCount = reports.filter((r) => r.status === 'Selesai').length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] text-[#11241B]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Band (Editorial asymmetric split) */}
        <section className="border-b border-[#DCE2DC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-medium text-[#11241B] tracking-[-0.025em] leading-[1.06] text-balance">
                  Lindungi Satwa Liar &amp; Hutan Nusantara Bersama
                </h1>

                <p className="text-base sm:text-lg text-[#4C5F54] leading-relaxed max-w-xl">
                  Laporkan temuan satwa terluka, perburuan liar, atau perambahan hutan secara
                  cepat dengan bukti foto dan titik lokasi agar segera ditindaklanjuti oleh
                  petugas konservasi.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleReportClick}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#16382C] text-[#F8F7F3] font-semibold text-sm hover:bg-[#1F4E3D] transition-colors cursor-pointer"
                  >
                    <FilePlus2 className="w-4 h-4" />
                    Buat Laporan
                  </button>
                  <Link
                    to="/edukasi"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-[#16382C]/30 text-[#11241B] font-medium text-sm hover:bg-[#EBF1EC] transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-[#16382C]" />
                    Lihat Edukasi
                  </Link>
                </div>

                {/* Live grounded field metrics separated by hairline */}
                <div className="pt-5 border-t border-[#DCE2DC] flex items-center gap-8 text-sm">
                  <div>
                    <span className="font-editorial text-2xl font-medium text-[#11241B] tabular-nums block leading-none">
                      {activeReportsCount}
                    </span>
                    <span className="text-xs text-[#4C5F54] mt-1 block">
                      Laporan tercatat
                    </span>
                  </div>
                  <div className="h-8 w-px bg-[#DCE2DC]" />
                  <div>
                    <span className="font-editorial text-2xl font-medium text-[#16382C] tabular-nums block leading-none">
                      {resolvedCount}
                    </span>
                    <span className="text-xs text-[#4C5F54] mt-1 block">
                      Ditangani tuntas
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Framed Illustration */}
              <div className="lg:col-span-6">
                <figure className="rounded-lg overflow-hidden border border-[#DCE2DC] bg-white">
                  <svg
                    viewBox="0 0 640 400"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Ilustrasi Hutan dan Satwa Konservasi"
                  >
                    <defs>
                      <linearGradient id="heroSky" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#143D30" />
                        <stop offset="100%" stopColor="#2D6A4F" />
                      </linearGradient>
                    </defs>
                    <rect width="640" height="400" fill="url(#heroSky)" />
                    <circle cx="520" cy="86" r="42" fill="#F4A261" opacity="0.85" />
                    <path d="M0 310 Q140 245 300 285 T640 265 L640 400 L0 400 Z" fill="#1B4332" />
                    <path d="M0 340 Q210 295 400 330 T640 315 L640 400 L0 400 Z" fill="#0F2E24" />
                    <polygon points="90,320 135,160 180,320" fill="#40916C" />
                    <polygon points="150,325 205,135 260,325" fill="#52B788" opacity="0.85" />
                    <polygon points="440,320 490,150 540,320" fill="#40916C" />
                    <polygon points="505,330 560,175 615,330" fill="#2D6A4F" />
                    <ellipse cx="330" cy="275" rx="46" ry="28" fill="#E9C46A" />
                    <rect x="302" y="292" width="8" height="38" rx="4" fill="#E9C46A" />
                    <rect x="350" y="292" width="8" height="38" rx="4" fill="#E9C46A" />
                    <path d="M362 262 L378 228 L398 232 L382 268 Z" fill="#E9C46A" />
                    <path
                      d="M376 228 L368 205 M376 228 L388 208"
                      stroke="#F4A261"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <figcaption className="px-4 py-2.5 border-t border-[#DCE2DC] flex items-center justify-between text-xs text-[#4C5F54]">
                    <span>Pemantauan Kawasan Konservasi Indonesia</span>
                    <span className="font-medium text-[#16382C]">Siaga 24/7</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Cara Melapor: Architectural 3-column hairline strip (no SaaS icon-box cards) */}
        <section className="border-b border-[#DCE2DC] bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#11241B] tracking-[-0.02em]">
                  Cara melapor
                </h2>
                <p className="text-sm text-[#4C5F54] mt-1">
                  Alur pelaporan yang ringkas dari lapangan hingga penanganan petugas.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#DCE2DC] divide-y md:divide-y-0 md:divide-x divide-[#DCE2DC]">
              <div className="pt-6 md:pt-7 md:pr-8 pb-6 md:pb-2 space-y-2">
                <span className="font-editorial text-2xl text-[#16382C] tabular-nums block">
                  1.
                </span>
                <h3 className="font-semibold text-base text-[#11241B]">Isi laporan</h3>
                <p className="text-sm text-[#4C5F54] leading-relaxed">
                  Pilih jenis kejadian, unggah foto bukti, tandai titik lokasi pada peta, dan
                  lengkapi deskripsi singkat.
                </p>
              </div>

              <div className="pt-6 md:pt-7 md:px-8 pb-6 md:pb-2 space-y-2">
                <span className="font-editorial text-2xl text-[#16382C] tabular-nums block">
                  2.
                </span>
                <h3 className="font-semibold text-base text-[#11241B]">
                  Diverifikasi petugas
                </h3>
                <p className="text-sm text-[#4C5F54] leading-relaxed">
                  Petugas konservasi memeriksa kelengkapan bukti serta memetakan lokasi untuk
                  tindak lanjut lapangan.
                </p>
              </div>

              <div className="pt-6 md:pt-7 md:pl-8 pb-2 space-y-2">
                <span className="font-editorial text-2xl text-[#16382C] tabular-nums block">
                  3.
                </span>
                <h3 className="font-semibold text-base text-[#11241B]">Pantau status</h3>
                <p className="text-sm text-[#4C5F54] leading-relaxed">
                  Lacak perkembangan laporan dari Menunggu, Diproses, hingga Selesai di halaman
                  Riwayat Laporan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Edukasi Satwa: Editorial article grid without heavy card boxes */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-7">
          <div className="flex items-end justify-between gap-4 border-b border-[#DCE2DC] pb-4">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#11241B] tracking-[-0.02em]">
                Edukasi satwa
              </h2>
              <p className="text-sm text-[#4C5F54] mt-1">
                Kenali satwa dilindungi dan langkah mitigasi konflik di sekitar hutan.
              </p>
            </div>
            <Link
              to="/edukasi"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16382C] hover:underline shrink-0"
            >
              Semua artikel
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
            {featuredArticles.map((art) => (
              <Link
                key={art.id}
                to={`/edukasi/${art.id}`}
                className="group flex flex-col gap-3"
              >
                <div className="aspect-[16/10] rounded-lg overflow-hidden border border-[#DCE2DC] bg-[#EBF1EC]">
                  <img
                    src={art.gambarUrl}
                    alt={art.judul}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-medium text-[#4C5F54]">
                    <span className="text-[#16382C] font-semibold">{art.kategori}</span>
                    <span className="tabular-nums">{art.tanggal}</span>
                  </div>
                  <h3 className="font-semibold text-sm text-[#11241B] leading-snug line-clamp-2 group-hover:text-[#16382C] group-hover:underline">
                    {art.judul}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#DCE2DC] bg-[#F8F7F3] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#4C5F54]">
          <span>RimbiWatch &middot; Sistem Pelaporan Satwa &amp; Konservasi Hutan</span>
          <span>Proyek Akhir Informatika &middot; 5260411008</span>
        </div>
      </footer>
    </div>
  );
};
