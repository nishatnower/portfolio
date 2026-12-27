'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { AdminUser } from '@/lib/admin-api';

interface AdminAccountContextValue {
  admin: AdminUser;
  setAdmin: (admin: AdminUser) => void;
}

const AdminAccountContext = createContext<AdminAccountContextValue | null>(null);

export function AdminAccountProvider({
  admin,
  setAdmin,
  children,
}: {
  admin: AdminUser;
  setAdmin: (admin: AdminUser) => void;
  children: ReactNode;
}) {
  return (
    <AdminAccountContext.Provider value={{ admin, setAdmin }}>
      {children}
    </AdminAccountContext.Provider>
  );
}

export function useAdminAccount(): AdminAccountContextValue {
  const context = useContext(AdminAccountContext);
  if (!context) {
    throw new Error('useAdminAccount must be used inside an AdminAccountProvider');
  }
  return context;
}
