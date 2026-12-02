import React from 'react';
import { AppLayout } from './AppLayout';

interface AppShellProps {
  pageTitle: string;
  description?: string;
  children: React.ReactNode;
}

/**
 * Backwards-compatible wrapper forwarding to AppLayout.
 */
export function AppShell({ pageTitle, description, children }: AppShellProps) {
  return (
    <AppLayout title={pageTitle} description={description}>
      {children}
    </AppLayout>
  );
}
