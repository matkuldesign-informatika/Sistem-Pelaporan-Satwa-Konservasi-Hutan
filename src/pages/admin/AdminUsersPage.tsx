import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { SidebarLayout } from '../../components/SidebarLayout';
import { AccountStatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';

const ROLE_OPTIONS: Array<'Semua' | UserRole> = ['Semua', 'pelapor', 'petugas', 'admin'];

export const AdminUsersPage: React.FC = () => {
  const { users } = useApp();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'Semua' | UserRole>('Semua');

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const q = search.trim().toLowerCase();
      const matchQuery =
        !q || u.nama.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const matchRole = roleFilter === 'Semua' || u.peran === roleFilter;
      return matchQuery && matchRole;
    });
  }, [users, search, roleFilter]);

  return (
    <SidebarLayout role="admin">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#17261E]">
            Kelola Pengguna
          </h1>
          <p className="text-sm text-[#5A7265] mt-1">
            Atur peran dan status aktif akun pengguna sistem.
          </p>
        </div>

        {/* Search & Peran filter matching 15_kelola_pengguna.png */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#5A7265] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari pengguna"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-[#C8DBD0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as 'Semua' | UserRole)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C8DBD0] text-sm capitalize focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
          >
            {ROLE_OPTIONS.map((r) => (
              <option key={r} value={r} className="capitalize">
                Peran: {r}
              </option>
            ))}
          </select>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-2xl border border-[#D4E0D7] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#EDF2EE] border-b border-[#D4E0D7] text-xs font-bold text-[#17261E]">
                  <th className="py-3 px-4">Nama</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Peran</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4ECE6]">
                {filtered.map((u) => (
                  <tr key={u.id} className="hover:bg-[#F9FBF9]">
                    <td className="py-3 px-4 font-medium text-[#17261E]">{u.nama}</td>
                    <td className="py-3 px-4 text-[#4A5D52]">{u.email}</td>
                    <td className="py-3 px-4 capitalize text-[#17261E]">{u.peran}</td>
                    <td className="py-3 px-4">
                      <AccountStatusBadge status={u.status} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        to={`/admin/pengguna/${u.id}`}
                        className="text-xs font-semibold text-[#1B4D3E] hover:underline"
                      >
                        Atur
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </SidebarLayout>
  );
};
