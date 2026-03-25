'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';

export default function DashboardLayout({ children }) {
  const { loading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If user is not authenticated, redirect to login
    if (!isAuthenticated && !loading) {
      router.push('/login');
    }
  }, [isAuthenticated, loading, router]);

  if (loading) {
    return <LoadingSpinner />;
  }

  // Don't show dashboard if user is not authenticated
  if (!isAuthenticated) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className='fixed top-0 left-0 right-0 h-[15vh] z-40'>
        <Header title="ToDoHQ" />
      </div>
      <div className='flex pt-[15vh] min-h-screen'>
        <div className='fixed left-0 top-[15vh] bottom-0 w-[20%] z-30'>
          <Sidebar />
        </div>
        <main className='flex-1 ml-[20%] overflow-y-auto'>
          {children}
        </main>
      </div>
    </div>
  );
}
