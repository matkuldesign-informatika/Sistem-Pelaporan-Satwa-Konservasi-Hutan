import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { SidebarLayout } from '../../components/SidebarLayout';
import { useApp } from '../../context/AppContext';
import { AccountStatus, UserRole } from '../../types';

export const AdminUserDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { users, updateUserAccount } = useApp();
  const navigate = useNavigate();

  const user = users.find((u) => u.id === id);

  const [peran, setPeran] = useState<UserRole>(user?.peran || 'pelapor');
  const [status, setStatus] = useState<AccountStatus>(user?.status || 'Aktif');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!user) {
    return (
      <SidebarLayout role="admin">
        <div className="space-y-4">
          <p className="text-sm text-[#5A7265]">Pengguna tidak ditemukan.</p>
          <Link
            to="/admin/pengguna"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4D3E] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Kelola Pengguna
          </Link>
        </div>
      </SidebarLayout>
    );
  }

  const handleConfirmSave = async () => {
    await updateUserAccount(user.id, peran, status);
    setConfirmOpen(false);
    setSaved(true);
  };

  return (
    <SidebarLayout role="admin">
      <div className="max-w-xl space-y-6">
        <div>
          <Link
            to="/admin/pengguna"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A7265] hover:text-[#1B4D3E] mb-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Kelola Pengguna
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#17261E]">
            Detail &amp; Atur Peran
          </h1>
        </div>

        {saved && (
          <div className="flex items-start gap-2 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-800">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Perubahan peran dan status akun berhasil disimpan.</span>
          </div>
        )}

        {/* User summary box matching 16_detail_pengguna.png */}
        <div className="bg-white rounded-2xl border border-[#D4E0D7] p-5 space-y-1">
          <p className="font-bold text-base text-[#17261E]">{user.nama}</p>
          <p className="text-sm text-[#5A7265]">
            {user.email} &middot; {user.nomorHp}
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#17261E] mb-1.5">
              Peran
            </label>
            <select
              value={peran}
              onChange={(e) => setPeran(e.target.value as UserRole)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C8DBD0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
            >
              <option value="pelapor">Pelapor</option>
              <option value="petugas">Petugas</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17261E] mb-1.5">
              Status akun
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as AccountStatus)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C8DBD0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
            >
              <option value="Aktif">Aktif</option>
              <option value="Nonaktif">Nonaktif</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/admin/pengguna')}
              className="py-2.5 px-4 rounded-xl border border-[#17261E] bg-white text-[#17261E] font-semibold text-sm hover:bg-[#F4F7F4] transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="py-2.5 px-4 rounded-xl bg-[#1B4D3E] text-white font-semibold text-sm hover:bg-[#143D30] transition-colors cursor-pointer"
            >
              Simpan Perubahan
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal matching 4_userflow_admin.jpg ("Konfirmasi?") */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#D4E0D7] max-w-sm w-full p-6 space-y-4 shadow-xl">
            <h2 className="text-lg font-bold text-[#17261E]">Konfirmasi Perubahan?</h2>
            <p className="text-sm text-[#4A5D52]">
              Simpan perubahan untuk <strong>{user.nama}</strong> dengan peran{' '}
              <strong className="capitalize">{peran}</strong> dan status{' '}
              <strong>{status}</strong>?
            </p>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="py-2 px-3 rounded-xl border border-[#17261E] text-sm font-semibold text-[#17261E] hover:bg-[#F4F7F4] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmSave}
                className="py-2 px-3 rounded-xl bg-[#1B4D3E] text-sm font-semibold text-white hover:bg-[#143D30] cursor-pointer"
              >
                Ya, Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </SidebarLayout>
  );
};
