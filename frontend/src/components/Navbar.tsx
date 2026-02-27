'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

// Navbar component - shows different links based on auth state
export default function Navbar() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-800">
          BlogPlatform
        </Link>

        <div className="flex items-center gap-2 sm:gap-4 flex-wrap justify-end">
          <Link href="/feed" className="text-gray-600 hover:text-gray-900 text-sm sm:text-base">
            Feed
          </Link>

          {loading ? (
            <span className="text-gray-400 text-sm">Loading...</span>
          ) : user ? (
            <>
              <Link
                href="/dashboard"
                className="text-gray-600 hover:text-gray-900 text-sm sm:text-base"
              >
                Dashboard
              </Link>
              <span className="text-sm text-gray-500 hidden sm:inline">
                {user.name || user.email}
              </span>
              <button
                onClick={handleLogout}
                className="text-sm text-red-500 hover:text-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-gray-600 hover:text-gray-900 text-sm sm:text-base"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="bg-blue-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-md text-sm hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
