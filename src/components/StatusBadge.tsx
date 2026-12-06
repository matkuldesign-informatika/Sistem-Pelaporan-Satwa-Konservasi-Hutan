import React from 'react';
import { AccountStatus, ReportStatus } from '../types';

const REPORT_STATUS_STYLES: Record<ReportStatus, string> = {
  Menunggu: 'bg-amber-50 text-amber-800 border-amber-200',
  Diproses: 'bg-sky-50 text-sky-800 border-sky-200',
  Selesai: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Ditolak: 'bg-red-50 text-red-800 border-red-200',
};

export const StatusBadge: React.FC<{ status: ReportStatus }> = ({ status }) => (
  <span
    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${REPORT_STATUS_STYLES[status]}`}
  >
    {status}
  </span>
);

export const AccountStatusBadge: React.FC<{ status: AccountStatus }> = ({ status }) => (
  <span
    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
      status === 'Aktif'
        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
        : 'bg-stone-100 text-stone-600 border-stone-300'
    }`}
  >
    {status}
  </span>
);
