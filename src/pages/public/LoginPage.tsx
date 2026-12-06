import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Trees } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';

export const LoginPage: React.FC = () => {
  const { login, loginAsRole } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const nextPath = params.get('next');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const redirectForRole = (role: UserRole) => {
    if (nextPath && role === 'pelapor') {
      navigate(nextPath);
      return;
    }
    if (role === 'petugas') navigate('/petugas');
    else if (role === 'admin') navigate('/admin/pengguna');
    else navigate('/riwayat');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Mohon isi email dan password.');
      return;
    }
    setSubmitting(true);
    const res = await login(email, password);
    setSubmitting(false);
    if (!res.ok || !res.user) {
      setError(res.error || 'Gagal masuk.');
      return;
    }
    redirectForRole(res.user.peran);
  };

  const handleQuickLogin = async (role: UserRole) => {
    setSubmitting(true);
    const user = await loginAsRole(role);
    setSubmitting(false);
    if (user) redirectForRole(user.peran);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3]">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-xl border border-[#DCE2DC] p-7 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 pb-5 border-b border-[#EFEFE9]">
            <div className="w-10 h-10 rounded-lg bg-[#16382C] text-[#F8F7F3] flex items-center justify-center">
              <Trees className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-editorial text-2xl font-medium text-[#11241B] leading-none">
                Masuk
              </h1>
              <p className="text-xs text-[#4C5F54] mt-1">
                Masuk ke portal pelaporan atau verifikasi lapangan.
              </p>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {forgotOpen && (
            <div className="p-3 rounded-lg bg-[#EBF1EC] border border-[#C8D6CB] text-xs text-[#11241B]">
              Untuk akun demo, password bawaan adalah{' '}
              <code className="font-bold">password123</code> atau gunakan akses cepat di bawah.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#4C5F54] mb-1" htmlFor="login-email">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                placeholder="nama@email.id"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-md border border-[#CBD4CD] bg-[#FCFCFA] text-sm focus:outline-none focus:border-[#16382C]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-medium text-[#4C5F54]" htmlFor="login-password">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotOpen((v) => !v)}
                  className="text-xs font-medium text-[#4C5F54] hover:text-[#16382C] cursor-pointer"
                >
                  Lupa password?
                </button>
              </div>
              <input
                id="login-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-md border border-[#CBD4CD] bg-[#FCFCFA] text-sm focus:outline-none focus:border-[#16382C]"
              />
            </div>

            <div className="space-y-2.5 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 rounded-md bg-[#16382C] text-[#F8F7F3] font-semibold text-sm hover:bg-[#1F4E3D] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {submitting ? 'Memproses...' : 'Masuk'}
              </button>
              <Link
                to="/daftar"
                className="block w-full py-2.5 rounded-md border border-[#CBD4CD] text-center text-[#11241B] font-medium text-sm hover:bg-[#F8F7F3] transition-colors"
              >
                Belum punya akun? Daftar
              </Link>
            </div>
          </form>

          <div className="pt-4 border-t border-[#EFEFE9] space-y-2.5">
            <p className="text-[11px] font-medium text-[#4C5F54] text-center">
              Akses Demo Cepat
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('pelapor')}
                className="py-2 px-2 rounded-md border border-[#DCE2DC] bg-[#F8F7F3] hover:bg-[#EBF1EC] text-[#16382C] text-xs font-semibold transition-colors cursor-pointer"
              >
                Pelapor
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('petugas')}
                className="py-2 px-2 rounded-md border border-[#DCE2DC] bg-[#F8F7F3] hover:bg-[#EBF1EC] text-[#16382C] text-xs font-semibold transition-colors cursor-pointer"
              >
                Petugas
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('admin')}
                className="py-2 px-2 rounded-md border border-[#DCE2DC] bg-[#F8F7F3] hover:bg-[#EBF1EC] text-[#16382C] text-xs font-semibold transition-colors cursor-pointer"
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
