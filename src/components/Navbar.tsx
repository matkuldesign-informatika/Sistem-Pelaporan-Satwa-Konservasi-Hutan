import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ChevronDown, Leaf, LogOut, Menu, Shield, Trees, User, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    setMenuOpen(false);
    navigate('/');
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors py-5 border-b-2 ${
      isActive
        ? 'text-[#11241B] border-[#16382C]'
        : 'text-[#4C5F54] border-transparent hover:text-[#11241B]'
    }`;

  return (
    <header className="sticky top-0 z-30 bg-[#F8F7F3]/95 backdrop-blur border-b border-[#DCE2DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-md bg-[#16382C] text-[#F8F7F3] flex items-center justify-center group-hover:bg-[#1F4E3D] transition-colors">
              <Trees className="w-4 h-4" />
            </div>
            <span className="font-bold text-base tracking-[-0.02em] text-[#11241B]">
              RimbiWatch
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            {currentUser?.peran === 'pelapor' ? (
              <>
                <NavLink to="/lapor" className={navLinkClass}>
                  Buat Laporan
                </NavLink>
                <NavLink to="/riwayat" className={navLinkClass}>
                  Riwayat
                </NavLink>
                <NavLink to="/edukasi" className={navLinkClass}>
                  Edukasi
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/" end className={navLinkClass}>
                  Beranda
                </NavLink>
                <NavLink to="/tentang" className={navLinkClass}>
                  Tentang
                </NavLink>
                <NavLink to="/edukasi" className={navLinkClass}>
                  Edukasi
                </NavLink>
              </>
            )}
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          {!currentUser ? (
            <>
              <Link
                to="/login"
                className="px-3.5 py-2 text-sm font-medium text-[#11241B] hover:bg-[#EBF1EC] rounded-md transition-colors"
              >
                Login
              </Link>
              <Link
                to="/daftar"
                className="px-4 py-2 text-sm font-semibold bg-[#16382C] text-[#F8F7F3] rounded-md hover:bg-[#1F4E3D] transition-colors"
              >
                Daftar
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((o) => !o)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-[#DCE2DC] bg-white hover:bg-[#EBF1EC] transition-colors text-sm font-medium text-[#11241B] cursor-pointer"
              >
                <span className="w-6 h-6 rounded bg-[#EBF1EC] text-[#16382C] flex items-center justify-center">
                  <User className="w-3.5 h-3.5" />
                </span>
                <span>{currentUser.nama}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#4C5F54]" />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-56 bg-white rounded-lg shadow-lg border border-[#DCE2DC] py-1 z-40">
                  <div className="px-3.5 py-2 border-b border-[#EFEFE9]">
                    <p className="text-xs font-semibold text-[#11241B] truncate">
                      {currentUser.nama}
                    </p>
                    <p className="text-[11px] text-[#4C5F54] capitalize">
                      Peran: {currentUser.peran}
                    </p>
                  </div>

                  {currentUser.peran === 'petugas' && (
                    <Link
                      to="/petugas"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-3.5 py-2 text-sm text-[#11241B] hover:bg-[#F8F7F3]"
                    >
                      <Shield className="w-4 h-4 text-[#16382C]" />
                      Dashboard Petugas
                    </Link>
                  )}

                  {currentUser.peran === 'admin' && (
                    <Link
                      to="/admin/pengguna"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-3.5 py-2 text-sm text-[#11241B] hover:bg-[#F8F7F3]"
                    >
                      <Shield className="w-4 h-4 text-[#16382C]" />
                      Kelola Pengguna
                    </Link>
                  )}

                  {currentUser.peran === 'pelapor' && (
                    <>
                      <Link
                        to="/lapor"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-3.5 py-2 text-sm text-[#11241B] hover:bg-[#F8F7F3]"
                      >
                        <Leaf className="w-4 h-4 text-[#16382C]" />
                        Buat Laporan
                      </Link>
                      <Link
                        to="/riwayat"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-3.5 py-2 text-sm text-[#11241B] hover:bg-[#F8F7F3]"
                      >
                        <Trees className="w-4 h-4 text-[#16382C]" />
                        Riwayat Laporan
                      </Link>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-red-700 hover:bg-red-50 text-left mt-1 border-t border-[#EFEFE9] cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Keluar
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((m) => !m)}
          className="md:hidden p-2 rounded-md text-[#11241B] hover:bg-[#EBF1EC]"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#DCE2DC] bg-[#F8F7F3] px-4 py-3 space-y-2">
          {currentUser?.peran === 'pelapor' ? (
            <>
              <Link to="/lapor" onClick={() => setMenuOpen(false)} className="block py-2 text-sm font-medium text-[#11241B]">
                Buat Laporan
              </Link>
              <Link to="/riwayat" onClick={() => setMenuOpen(false)} className="block py-2 text-sm font-medium text-[#11241B]">
                Riwayat
              </Link>
              <Link to="/edukasi" onClick={() => setMenuOpen(false)} className="block py-2 text-sm font-medium text-[#11241B]">
                Edukasi
              </Link>
            </>
          ) : (
            <>
              <Link to="/" onClick={() => setMenuOpen(false)} className="block py-2 text-sm font-medium text-[#11241B]">
                Beranda
              </Link>
              <Link to="/tentang" onClick={() => setMenuOpen(false)} className="block py-2 text-sm font-medium text-[#11241B]">
                Tentang
              </Link>
              <Link to="/edukasi" onClick={() => setMenuOpen(false)} className="block py-2 text-sm font-medium text-[#11241B]">
                Edukasi
              </Link>
            </>
          )}

          <div className="pt-2 border-t border-[#DCE2DC] flex flex-col gap-2">
            {!currentUser ? (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="w-full py-2 text-center text-sm font-medium border border-[#16382C] text-[#16382C] rounded-md">
                  Login
                </Link>
                <Link to="/daftar" onClick={() => setMenuOpen(false)} className="w-full py-2 text-center text-sm font-semibold bg-[#16382C] text-[#F8F7F3] rounded-md">
                  Daftar
                </Link>
              </>
            ) : (
              <>
                {currentUser.peran === 'petugas' && (
                  <Link to="/petugas" onClick={() => setMenuOpen(false)} className="py-2 text-sm font-semibold text-[#16382C]">
                    Dashboard Petugas
                  </Link>
                )}
                {currentUser.peran === 'admin' && (
                  <Link to="/admin/pengguna" onClick={() => setMenuOpen(false)} className="py-2 text-sm font-semibold text-[#16382C]">
                    Kelola Pengguna
                  </Link>
                )}
                <button type="button" onClick={handleLogout} className="w-full py-2 text-left text-sm font-semibold text-red-700">
                  Keluar ({currentUser.nama})
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
