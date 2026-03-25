'use client';

import { useAuth } from '@/context/AuthContext';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';

export default function DashboardLayout({ children }) {
  const { loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className='h-[15vh]'>

      <Header title="ToDoHQ" />
      </div>
      <div className='h-[90vh]'>


      <main className='flex gap-20'>
      <Sidebar />
        {children}
      </main>
      </div>

    </div>
  );
}
