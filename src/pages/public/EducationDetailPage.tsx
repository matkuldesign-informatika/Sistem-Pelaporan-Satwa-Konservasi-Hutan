import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { useApp } from '../../context/AppContext';

export const EducationDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { articles } = useApp();

  const article = articles.find((a) => a.id === id) || articles[0];
  const others = articles.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        <Link
          to="/edukasi"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4C5F54] hover:text-[#16382C]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Edukasi / Artikel
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <article className="lg:col-span-8 space-y-6">
            <header className="space-y-2 border-b border-[#DCE2DC] pb-5">
              <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#11241B] leading-tight">
                {article.judul}
              </h1>
              <p className="text-xs text-[#4C5F54] tabular-nums">
                {article.tanggal} &middot; {article.penulis}
              </p>
            </header>

            <div className="rounded-lg overflow-hidden border border-[#DCE2DC] bg-white">
              <img
                src={article.gambarUrl}
                alt={article.judul}
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="space-y-4 max-w-[68ch]">
              {article.paragraf.map((p, idx) => (
                <p
                  key={idx}
                  className="text-base text-[#1E2F26] leading-[1.75]"
                >
                  {p}
                </p>
              ))}
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-4 lg:border-l lg:border-[#DCE2DC] lg:pl-8">
            <h2 className="font-semibold text-sm text-[#11241B] uppercase tracking-wider">
              Artikel lainnya
            </h2>
            <div className="divide-y divide-[#DCE2DC]">
              {others.map((item) => (
                <Link
                  key={item.id}
                  to={`/edukasi/${item.id}`}
                  className="group flex items-start gap-3.5 py-3.5 first:pt-0"
                >
                  <img
                    src={item.gambarUrl}
                    alt={item.judul}
                    className="w-20 h-14 rounded-md object-cover shrink-0 bg-[#EBF1EC] border border-[#DCE2DC]"
                  />
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#11241B] line-clamp-2 group-hover:text-[#16382C] group-hover:underline">
                      {item.judul}
                    </h3>
                    <p className="text-[11px] text-[#4C5F54] mt-1 tabular-nums">
                      {item.tanggal}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};
