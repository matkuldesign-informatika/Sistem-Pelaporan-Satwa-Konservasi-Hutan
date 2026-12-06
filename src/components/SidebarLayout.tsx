import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Map as MapIcon,
  Menu,
  Trees,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface SidebarLayoutProps {
  role: 'petugas' | 'admin';
  children: React.ReactNode;
}

export const SidebarLayout: React.FC<SidebarLayoutProps> = ({ role, children }) => {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const petugasLinks = [
    { to: '/petugas', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/petugas/laporan', label: 'Daftar Laporan', icon: ClipboardList, end: false },
    { to: '/petugas/peta', label: 'Peta Laporan', icon: MapIcon, end: true },
  ];

  const adminLinks = [
    { to: '/admin/pengguna', label: 'Kelola Pengguna', icon: Users, end: false },
  ];

  const links = role === 'petugas' ? petugasLinks : adminLinks;

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#16382C] text-[#F8F7F3]'
        : 'text-[#31443A] hover:bg-[#E4EAE5]'
    }`;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#EFEFE9] border-r border-[#DCE2DC]">
      <div className="p-5 border-b border-[#DCE2DC]">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-md bg-[#16382C] text-[#F8F7F3] flex items-center justify-center">
            <Trees className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-sm text-[#11241B] block leading-none">
              RimbiWatch
            </span>
            <span className="text-[11px] font-medium text-[#4C5F54] capitalize">
              Portal {role}
            </span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-3.5 space-y-1.5">
        {links.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={navClass}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#D4E0D7] space-y-3">
        <div className="px-2">
          <p className="text-xs font-semibold text-[#17261E] truncate">
            {currentUser?.nama || 'Pengguna'}
          </p>
          <p className="text-[11px] text-[#5A7265] truncate">
            {currentUser?.email}
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-red-700 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F8F7F3]">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Header + Drawer */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden sticky top-0 z-20 bg-white border-b border-[#D8E3DC] px-4 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-[#17261E]">
            <Trees className="w-5 h-5 text-[#1B4D3E]" />
            <span>RimbiWatch</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="p-2 rounded-lg text-[#17261E] hover:bg-[#EDF2EE]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        {mobileOpen && (
          <div className="md:hidden fixed inset-0 z-30 flex">
            <div className="w-64 h-full">{sidebarContent}</div>
            <div
              className="flex-1 bg-black/30"
              onClick={() => setMobileOpen(false)}
            />
          </div>
        )}

        <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
