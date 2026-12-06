import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_ARTICLES, INITIAL_REPORTS, INITIAL_USERS } from '../data/seedData';
import {
  AccountStatus,
  DraftReport,
  EducationArticle,
  ReportStatus,
  UserAccount,
  UserRole,
  WildlifeReport,
} from '../types';

const STORAGE_KEYS = {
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

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<UserAccount[]>(INITIAL_USERS);
  const [reports, setReports] = useState<WildlifeReport[]>(INITIAL_REPORTS);
  const [articles, setArticles] = useState<EducationArticle[]>(INITIAL_ARTICLES);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() =>
    loadFromStorage<UserAccount | null>(STORAGE_KEYS.sessionUser, null)
  );
  const [draftReport, setDraftReport] = useState<DraftReport>(() =>
    loadFromStorage(STORAGE_KEYS.draft, EMPTY_DRAFT)
  );

  // Sync initial data from Express + SQLite backend
  useEffect(() => {
    let active = true;
    async function hydrate() {
      try {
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
        // Keep seeded fallback if backend is offline
      }
    }
    hydrate();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.sessionUser, JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.draft, JSON.stringify(draftReport));
  }, [draftReport]);

  const login = async (email: string, password: string) => {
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
      return { ok: false, error: 'Tidak dapat terhubung ke server backend.' };
    }
  };

  const loginAsRole = async (role: UserRole): Promise<UserAccount | null> => {
    try {
      const res = await fetch('/api/auth/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role }),
      });
      if (!res.ok) return null;
      const data = await res.json();
      setCurrentUser(data.user);
      return data.user as UserAccount;
    } catch {
      return null;
    }
  };

  const register = async (payload: {
    nama: string;
    email: string;
    nomorHp: string;
    password: string;
  }) => {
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
      return { ok: false, error: 'Tidak dapat terhubung ke server backend.' };
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const resetDraftReport = () => {
    setDraftReport(EMPTY_DRAFT);
  };

  const submitDraftReport = async (): Promise<WildlifeReport | null> => {
    if (!currentUser || !draftReport.jenis) return null;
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
      if (!res.ok) return null;
      const data = await res.json();
      const created = data.report as WildlifeReport;
      setReports((prev) => [created, ...prev]);
      setDraftReport(EMPTY_DRAFT);
      return created;
    } catch {
      return null;
    }
  };

  const updateReportStatus = async (
    reportId: string,
    newStatus: ReportStatus,
    catatan: string
  ) => {
    const res = await fetch(`/api/reports/${reportId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        status: newStatus,
        catatan,
        petugasNama: currentUser?.nama || 'Petugas Konservasi',
      }),
    });
    if (res.ok) {
      const data = await res.json();
      const updated = data.report as WildlifeReport;
      setReports((prev) => prev.map((r) => (r.id === reportId ? updated : r)));
    }
  };

  const updateUserAccount = async (
    userId: string,
    peran: UserRole,
    status: AccountStatus
  ) => {
    const res = await fetch(`/api/users/${userId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ peran, status }),
    });
    if (res.ok) {
      const data = await res.json();
      const updated = data.user as UserAccount;
      setUsers((prev) => prev.map((u) => (u.id === userId ? updated : u)));
    }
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
