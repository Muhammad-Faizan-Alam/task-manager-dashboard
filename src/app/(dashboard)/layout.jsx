'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';

export default function DashboardLayout({ children }) {
  const { loading, isAuthenticated } = useAuth();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
      {/* Desktop Header - Fixed */}
      <div className='fixed top-0 left-0 right-0 h-16 md:h-[15vh] z-40'>
        <Header title="ToDoHQ" sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      </div>

      <div className='flex pt-16 md:pt-[15vh] min-h-screen'>
        {/* Desktop Sidebar - Hidden on mobile */}
        <div className='hidden md:block fixed left-0 top-16 md:top-[15vh] bottom-0 md:w-[20%] z-30'>
          <Sidebar handleClose={() => setSidebarOpen(false)} />
        </div>

        {/* Mobile Sidebar - Modal overlay */}
        {sidebarOpen && (
          <>
            {/* Backdrop */}
            <div
              className='fixed inset-0 bg-black/50 z-20 md:hidden'
              onClick={() => setSidebarOpen(false)}
            />
            {/* Mobile Sidebar */}
            <div className='fixed left-0 top-16 bottom-0 w-64 bg-white z-30 md:hidden overflow-y-auto'>
              <Sidebar handleClose={() => setSidebarOpen(false)} isMobile={true} />
            </div>
          </>
        )}

        {/* Main Content */}
        <main className='flex-1 md:ml-[20%] overflow-y-auto w-full'>
          {children}
        </main>
      </div>
    </div>
  );
}
