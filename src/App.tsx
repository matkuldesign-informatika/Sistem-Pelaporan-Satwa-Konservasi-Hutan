import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { AboutPage } from './pages/public/AboutPage';
import { EducationDetailPage } from './pages/public/EducationDetailPage';
import { EducationListPage } from './pages/public/EducationListPage';
import { LandingPage } from './pages/public/LandingPage';
import { LoginPage } from './pages/public/LoginPage';
import { RegisterPage } from './pages/public/RegisterPage';
import { CreateReportPage } from './pages/pelapor/CreateReportPage';
import { ReportDetailPage } from './pages/pelapor/ReportDetailPage';
import { ReportHistoryPage } from './pages/pelapor/ReportHistoryPage';
import { ReviewReportPage } from './pages/pelapor/ReviewReportPage';
import { PetugasDashboardPage } from './pages/petugas/PetugasDashboardPage';
import { PetugasMapPage } from './pages/petugas/PetugasMapPage';
import { PetugasReportListPage } from './pages/petugas/PetugasReportListPage';
import { PetugasVerifyReportPage } from './pages/petugas/PetugasVerifyReportPage';
import { AdminUserDetailPage } from './pages/admin/AdminUserDetailPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { UserRole } from './types';

const RequireRole: React.FC<{ role: UserRole; children: React.ReactNode }> = ({
  role,
  children,
}) => {
  const { currentUser } = useApp();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  if (currentUser.peran !== role) {
    if (currentUser.peran === 'petugas') return <Navigate to="/petugas" replace />;
    if (currentUser.peran === 'admin') return <Navigate to="/admin/pengguna" replace />;
    return <Navigate to="/riwayat" replace />;
  }
  return <>{children}</>;
};

export function App() {
  return (
    <AppProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          {/* Publik */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/tentang" element={<AboutPage />} />
          <Route path="/edukasi" element={<EducationListPage />} />
          <Route path="/edukasi/:id" element={<EducationDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/daftar" element={<RegisterPage />} />

          {/* Pelapor */}
          <Route
            path="/lapor"
            element={
              <RequireRole role="pelapor">
                <CreateReportPage />
              </RequireRole>
            }
          />
          <Route
            path="/lapor/cek"
            element={
              <RequireRole role="pelapor">
                <ReviewReportPage />
              </RequireRole>
            }
          />
          <Route
            path="/riwayat"
            element={
              <RequireRole role="pelapor">
                <ReportHistoryPage />
              </RequireRole>
            }
          />
          <Route
            path="/riwayat/:id"
            element={
              <RequireRole role="pelapor">
                <ReportDetailPage />
              </RequireRole>
            }
          />

          {/* Petugas */}
          <Route
            path="/petugas"
            element={
              <RequireRole role="petugas">
                <PetugasDashboardPage />
              </RequireRole>
            }
          />
          <Route
            path="/petugas/laporan"
            element={
              <RequireRole role="petugas">
                <PetugasReportListPage />
              </RequireRole>
            }
          />
          <Route
            path="/petugas/laporan/:id"
            element={
              <RequireRole role="petugas">
                <PetugasVerifyReportPage />
              </RequireRole>
            }
          />
          <Route
            path="/petugas/peta"
            element={
              <RequireRole role="petugas">
                <PetugasMapPage />
              </RequireRole>
            }
          />

          {/* Admin */}
          <Route
            path="/admin/pengguna"
            element={
              <RequireRole role="admin">
                <AdminUsersPage />
              </RequireRole>
            }
          />
          <Route
            path="/admin/pengguna/:id"
            element={
              <RequireRole role="admin">
                <AdminUserDetailPage />
              </RequireRole>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
