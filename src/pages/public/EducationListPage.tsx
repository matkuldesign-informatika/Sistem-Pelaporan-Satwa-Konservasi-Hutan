import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { useApp } from '../../context/AppContext';

export const EducationListPage: React.FC = () => {
  const { articles } = useApp();
  const [query, setQuery] = useState('');

  const filtered = articles.filter(
    (a) =>
      a.judul.toLowerCase().includes(query.trim().toLowerCase()) ||
      a.kategori.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE2DC] pb-5">
          <div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#11241B]">
              Edukasi Satwa
            </h1>
            <p className="text-sm text-[#4C5F54] mt-1">
              Artikel pengetahuan satwa dilindungi dan panduan pelestarian hutan.
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#4C5F54] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari artikel"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-md bg-white border border-[#CBD4CD] text-sm focus:outline-none focus:border-[#16382C]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-lg border border-[#DCE2DC] p-10 text-center text-sm text-[#4C5F54]">
            Tidak ada artikel yang cocok dengan pencarian &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {filtered.map((art) => (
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
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-medium text-[#4C5F54]">
                    <span className="text-[#16382C] font-semibold">{art.kategori}</span>
                    <span className="tabular-nums">{art.tanggal}</span>
                  </div>
                  <h2 className="font-semibold text-base text-[#11241B] leading-snug group-hover:text-[#16382C] group-hover:underline">
                    {art.judul}
                  </h2>
                  <p className="text-xs text-[#4C5F54] line-clamp-2 leading-relaxed">
                    {art.ringkasan}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
