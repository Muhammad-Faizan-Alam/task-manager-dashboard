'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import LoadingSpinner from '@/components/common/LoadingSpinner';

export default function AuthLayout({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If user is already authenticated, redirect to tasks
    if (isAuthenticated && !loading) {
      router.push('/tasks');
    }
  }, [isAuthenticated, loading, router]);

  // Show loading spinner while checking auth status
  if (loading) {
    return <LoadingSpinner />;
  }

  // Don't show auth pages if user is authenticated
  if (isAuthenticated) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-[#FF6767] flex flex-col items-center justify-center py-20 sm:px-6 lg:px-20 bg-[url('/auth-bg.svg')] h-screen w-full bg-contain bg-center">
      <div className="">
      {children}
      </div>
    </div>
  );
}
