'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import LoadingSpinner from '@/components/common/LoadingSpinner';

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        {isAuthenticated && user ? (
          // Logged in view
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-12">
              <div className="text-center mb-8">
                <div className="w-24 h-24 rounded-full bg-[#FF6767] text-white flex items-center justify-center mx-auto mb-6 text-4xl font-bold">
                  {user.firstName?.[0]?.toUpperCase() ?? 'U'}
                </div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                  Welcome, {user.firstName}!
                </h1>
                <p className="text-gray-600 text-lg mb-8">
                  You're logged into your Task Management System
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-8 mb-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-6">Your Information</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-white rounded-lg border border-gray-200">
                    <span className="text-gray-600 font-medium">Name:</span>
                    <span className="text-gray-900 font-semibold text-lg">
                      {user.firstName} {user.lastName}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-white rounded-lg border border-gray-200">
                    <span className="text-gray-600 font-medium">Email:</span>
                    <span className="text-gray-900 font-semibold text-lg break-all">
                      {user.email}
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href="/tasks"
                className="block w-full text-center bg-[#FF6767] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#ff5555] transition transform hover:scale-105"
              >
                Go to Tasks
              </Link>
            </div>
          </div>
        ) : (
          // Not logged in view
          <>
            <div className="text-center mb-16">
              <h1 className="text-5xl font-bold text-gray-900 mb-4">
                Task Management System
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Organize your tasks efficiently, track progress, and boost your productivity with our intuitive task management platform.
              </p>
              <div className="space-x-4">
                <Link
                  href="/login"
                  className="inline-block bg-[#FF6767] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#ff5555] transition transform hover:scale-105"
                >
                  Get Started
                </Link>
                <Link
                  href="/register"
                  className="inline-block bg-white text-[#FF6767] px-8 py-3 rounded-lg font-semibold border-2 border-[#FF6767] hover:bg-gray-50 transition transform hover:scale-105"
                >
                  Create Account
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="text-3xl mb-3">📝</div>
                <h3 className="text-lg font-semibold mb-2">Create Tasks</h3>
                <p className="text-gray-600">Easily create and organize your tasks with titles, descriptions, and priorities.</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="text-3xl mb-3">🎯</div>
                <h3 className="text-lg font-semibold mb-2">Track Progress</h3>
                <p className="text-gray-600">Monitor task status and mark them as completed when done.</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="text-3xl mb-3">⚡</div>
                <h3 className="text-lg font-semibold mb-2">Stay Organized</h3>
                <p className="text-gray-600">Filter, sort, and search tasks to find what you need quickly.</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
