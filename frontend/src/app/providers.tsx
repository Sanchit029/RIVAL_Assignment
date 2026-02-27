'use client';

import { AuthProvider } from '@/context/AuthContext';

// Providers wrapper - wraps the app with client-side providers
// We need this because AuthProvider uses useState/useEffect (client components)
// but the root layout is a server component
export function Providers({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}
