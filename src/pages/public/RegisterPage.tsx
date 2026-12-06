import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { useApp } from '../../context/AppContext';

export const RegisterPage: React.FC = () => {
  const { register } = useApp();
  const navigate = useNavigate();

  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [nomorHp, setNomorHp] = useState('');
  const [password, setPassword] = useState('');
  const [ulangiPassword, setUlangiPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!nama.trim() || !email.trim() || !nomorHp.trim() || !password) {
      setError('Semua kolom wajib diisi.');
      return;
    }
    if (password.length < 6) {
      setError('Password minimal 6 karakter.');
      return;
    }
    if (password !== ulangiPassword) {
      setError('Konfirmasi password tidak cocok.');
      return;
    }

    setSubmitting(true);
    const res = await register({ nama, email, nomorHp, password });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error || 'Gagal mendaftar.');
      return;
    }
    navigate('/lapor');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3]">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-xl border border-[#DCE2DC] p-7 sm:p-8 space-y-5">
          <div className="pb-4 border-b border-[#EFEFE9]">
            <h1 className="font-editorial text-2xl font-medium text-[#11241B]">
              Buat akun
            </h1>
            <p className="text-xs text-[#4C5F54] mt-1">
              Daftar sebagai Pelapor untuk mengirim dan memantau laporan satwa.
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <input
              type="text"
              placeholder="Nama lengkap"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-md border border-[#CBD4CD] bg-[#FCFCFA] text-sm focus:outline-none focus:border-[#16382C]"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-md border border-[#CBD4CD] bg-[#FCFCFA] text-sm focus:outline-none focus:border-[#16382C]"
            />
            <input
              type="tel"
              placeholder="Nomor HP"
              value={nomorHp}
              onChange={(e) => setNomorHp(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-md border border-[#CBD4CD] bg-[#FCFCFA] text-sm focus:outline-none focus:border-[#16382C]"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-md border border-[#CBD4CD] bg-[#FCFCFA] text-sm focus:outline-none focus:border-[#16382C]"
            />
            <input
              type="password"
              placeholder="Ulangi password"
              value={ulangiPassword}
              onChange={(e) => setUlangiPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-md border border-[#CBD4CD] bg-[#FCFCFA] text-sm focus:outline-none focus:border-[#16382C]"
            />

            <div className="space-y-2.5 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 rounded-md bg-[#16382C] text-[#F8F7F3] font-semibold text-sm hover:bg-[#1F4E3D] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {submitting ? 'Mendaftarkan...' : 'Daftar'}
              </button>
              <Link
                to="/login"
                className="block w-full py-2.5 rounded-md border border-[#CBD4CD] text-center text-[#11241B] font-medium text-sm hover:bg-[#F8F7F3] transition-colors"
              >
                Sudah punya akun? Login
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};
