import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_ARTICLES, INITIAL_REPORTS, INITIAL_USERS } from '../data/seedData';
import {
  AccountStatus,
  DraftReport,
  EducationArticle,
  ReportStatus,
  ReportType,
  UserAccount,
  UserRole,
  WildlifeReport,
} from '../types';

const STORAGE_KEYS = {
  users: 'rimbiwatch_users_v2',
  reports: 'rimbiwatch_reports_v2',
  sessionUser: 'rimbiwatch_session_user_v2',
  draft: 'rimbiwatch_draft_v1',
};

const EMPTY_DRAFT: DraftReport = {
  jenis: '',
  fotoUrl: '',
  lat: -1.832,
  lng: 113.921,
  alamat: '',
  deskripsi: '',
};

interface AppContextValue {
  users: UserAccount[];
  reports: WildlifeReport[];
  articles: EducationArticle[];
  currentUser: UserAccount | null;
  draftReport: DraftReport;
  setDraftReport: React.Dispatch<React.SetStateAction<DraftReport>>;
  resetDraftReport: () => void;
  login: (
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string; user?: UserAccount }>;
  loginAsRole: (role: UserRole) => Promise<UserAccount | null>;
  register: (data: {
    nama: string;
    email: string;
    nomorHp: string;
    password: string;
  }) => Promise<{ ok: boolean; error?: string; user?: UserAccount }>;
  logout: () => void;
  submitDraftReport: () => Promise<WildlifeReport | null>;
  updateReportStatus: (
    reportId: string,
    newStatus: ReportStatus,
    catatan: string
  ) => Promise<void>;
  updateUserAccount: (
    userId: string,
    peran: UserRole,
    status: AccountStatus
  ) => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function nowFormatted(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

function todayIso(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<UserAccount[]>(() =>
    loadFromStorage(STORAGE_KEYS.users, INITIAL_USERS)
  );
  const [reports, setReports] = useState<WildlifeReport[]>(() =>
    loadFromStorage(STORAGE_KEYS.reports, INITIAL_REPORTS)
  );
  const [articles, setArticles] = useState<EducationArticle[]>(INITIAL_ARTICLES);
  const [backendOnline, setBackendOnline] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() =>
    loadFromStorage<UserAccount | null>(STORAGE_KEYS.sessionUser, null)
  );
  const [draftReport, setDraftReport] = useState<DraftReport>(() =>
    loadFromStorage(STORAGE_KEYS.draft, EMPTY_DRAFT)
  );

  // Use Express + SQLite backend when available; otherwise run in static localStorage mode
  useEffect(() => {
    let active = true;
    async function hydrate() {
      try {
        const healthRes = await fetch('/api/health');
        const contentType = healthRes.headers.get('content-type') || '';
        if (!healthRes.ok || !contentType.includes('application/json')) return;

        if (!active) return;
        setBackendOnline(true);

        const [repRes, usrRes, artRes] = await Promise.all([
          fetch('/api/reports'),
          fetch('/api/users'),
          fetch('/api/articles'),
        ]);
        if (!active) return;
        if (repRes.ok) {
          const data = await repRes.json();
          if (Array.isArray(data.reports)) setReports(data.reports);
        }
        if (usrRes.ok) {
          const data = await usrRes.json();
          if (Array.isArray(data.users)) setUsers(data.users);
        }
        if (artRes.ok) {
          const data = await artRes.json();
          if (Array.isArray(data.articles) && data.articles.length > 0) {
            setArticles(data.articles);
          }
        }
      } catch {
        // Static demo mode fallback
      }
    }
    hydrate();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!backendOnline) {
      localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
    }
  }, [users, backendOnline]);

  useEffect(() => {
    if (!backendOnline) {
      localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify(reports));
    }
  }, [reports, backendOnline]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.sessionUser, JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.draft, JSON.stringify(draftReport));
  }, [draftReport]);

  const loginLocal = (email: string, password: string) => {
    const found = users.find(
      (u) => u.email.trim().toLowerCase() === email.trim().toLowerCase()
    );
    if (!found || found.password !== password) {
      return { ok: false, error: 'Email atau password tidak sesuai.' };
    }
    if (found.status === 'Nonaktif') {
      return {
        ok: false,
        error: 'Akun Anda berstatus Nonaktif. Hubungi Admin untuk mengaktifkan kembali.',
      };
    }
    setCurrentUser(found);
    return { ok: true, user: found };
  };

  const login = async (email: string, password: string) => {
    if (!backendOnline) {
      return loginLocal(email, password);
    }
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false, error: data.error || 'Gagal masuk.' };
      }
      setCurrentUser(data.user);
      return { ok: true, user: data.user as UserAccount };
    } catch {
      return loginLocal(email, password);
    }
  };

  const loginAsRole = async (role: UserRole): Promise<UserAccount | null> => {
    if (backendOnline) {
      try {
        const res = await fetch('/api/auth/demo', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ role }),
        });
        if (res.ok) {
          const data = await res.json();
          setCurrentUser(data.user);
          return data.user as UserAccount;
        }
      } catch {
        // fallback below
      }
    }
    const found = users.find((u) => u.peran === role && u.status === 'Aktif') ?? null;
    if (found) setCurrentUser(found);
    return found;
  };

  const register = async (payload: {
    nama: string;
    email: string;
    nomorHp: string;
    password: string;
  }) => {
    if (backendOnline) {
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data.error || 'Gagal mendaftar.' };
        }
        const created = data.user as UserAccount;
        setUsers((prev) => [created, ...prev]);
        setCurrentUser(created);
        return { ok: true, user: created };
      } catch {
        // fallback below
      }
    }

    const exists = users.some(
      (u) => u.email.trim().toLowerCase() === payload.email.trim().toLowerCase()
    );
    if (exists) {
      return { ok: false, error: 'Email sudah terdaftar. Silakan gunakan email lain.' };
    }
    const newUser: UserAccount = {
      id: `usr-${Date.now()}`,
      nama: payload.nama.trim(),
      email: payload.email.trim().toLowerCase(),
      nomorHp: payload.nomorHp.trim(),
      password: payload.password,
      peran: 'pelapor',
      status: 'Aktif',
      createdAt: todayIso(),
    };
    setUsers((prev) => [newUser, ...prev]);
    setCurrentUser(newUser);
    return { ok: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const resetDraftReport = () => {
    setDraftReport(EMPTY_DRAFT);
  };

  const submitDraftReport = async (): Promise<WildlifeReport | null> => {
    if (!currentUser || !draftReport.jenis) return null;

    if (backendOnline) {
      try {
        const res = await fetch('/api/reports', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jenis: draftReport.jenis,
            fotoUrl: draftReport.fotoUrl || INITIAL_REPORTS[0].fotoUrl,
            lat: draftReport.lat,
            lng: draftReport.lng,
            alamat: draftReport.alamat,
            deskripsi: draftReport.deskripsi,
            pelaporId: currentUser.id,
            pelaporNama: currentUser.nama,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          const created = data.report as WildlifeReport;
          setReports((prev) => [created, ...prev]);
          setDraftReport(EMPTY_DRAFT);
          return created;
        }
      } catch {
        // fallback below
      }
    }

    const kode = `#${String(reports.length + 1).padStart(3, '0')}`;
    const shortLoc = draftReport.alamat.split(',')[0]?.trim() || 'Kawasan Hutan';
    const created: WildlifeReport = {
      id: `rep-${Date.now()}`,
      kode,
      judul: `${draftReport.jenis} di ${shortLoc}`,
      jenis: draftReport.jenis as ReportType,
      fotoUrl: draftReport.fotoUrl || INITIAL_REPORTS[0].fotoUrl,
      lokasi: {
        lat: draftReport.lat,
        lng: draftReport.lng,
        alamat: draftReport.alamat.trim(),
      },
      deskripsi: draftReport.deskripsi.trim(),
      pelaporId: currentUser.id,
      pelaporNama: currentUser.nama,
      tanggal: todayIso(),
      status: 'Menunggu',
      riwayatStatus: [
        {
          status: 'Menunggu',
          tanggal: nowFormatted(),
          catatan: 'Laporan dikirim oleh pelapor dan menunggu verifikasi petugas.',
        },
      ],
    };
    setReports((prev) => [created, ...prev]);
    setDraftReport(EMPTY_DRAFT);
    return created;
  };

  const updateReportStatus = async (
    reportId: string,
    newStatus: ReportStatus,
    catatan: string
  ) => {
    const petugasNama = currentUser?.nama || 'Petugas Konservasi';
    if (backendOnline) {
      try {
        const res = await fetch(`/api/reports/${reportId}/status`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            status: newStatus,
            catatan,
            petugasNama,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          const updated = data.report as WildlifeReport;
          setReports((prev) => prev.map((r) => (r.id === reportId ? updated : r)));
          return;
        }
      } catch {
        // fallback below
      }
    }

    setReports((prev) =>
      prev.map((rep) => {
        if (rep.id !== reportId) return rep;
        return {
          ...rep,
          status: newStatus,
          catatanPetugas: catatan.trim() || rep.catatanPetugas,
          riwayatStatus: [
            ...rep.riwayatStatus,
            {
              status: newStatus,
              tanggal: nowFormatted(),
              catatan: catatan.trim() || undefined,
              petugasNama,
            },
          ],
        };
      })
    );
  };

  const updateUserAccount = async (
    userId: string,
    peran: UserRole,
    status: AccountStatus
  ) => {
    if (backendOnline) {
      try {
        const res = await fetch(`/api/users/${userId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ peran, status }),
        });
        if (res.ok) {
          const data = await res.json();
          const updated = data.user as UserAccount;
          setUsers((prev) => prev.map((u) => (u.id === userId ? updated : u)));
          return;
        }
      } catch {
        // fallback below
      }
    }

    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, peran, status } : u))
    );
  };

  return (
    <AppContext.Provider
      value={{
        users,
        reports,
        articles,
        currentUser,
        draftReport,
        setDraftReport,
        resetDraftReport,
        login,
        loginAsRole,
        register,
        logout,
        submitDraftReport,
        updateReportStatus,
        updateUserAccount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
