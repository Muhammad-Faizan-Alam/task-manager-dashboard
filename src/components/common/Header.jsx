'use client';

import React from 'react'
import { Menu, X } from 'lucide-react';

const Header = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <div className="h-16 md:h-[15vh] bg-white border-b border-gray-100 flex items-center px-4 md:px-8 justify-between">
      <div className="flex items-center gap-4">
        {/* Mobile menu button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition"
        >
          {sidebarOpen ? (
            <X size={24} className="text-[#FF6767]" />
          ) : (
            <Menu size={24} className="text-[#FF6767]" />
          )}
        </button>
        <h1 className="text-[#FF6767] text-xl md:text-2xl font-bold tracking-tight">ToDoHQ</h1>
      </div>
    </div>
  )
}

export default Header
