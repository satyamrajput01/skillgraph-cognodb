// src/components/layout/Layout.tsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { DatabaseConfigModal } from '../common/DatabaseConfigModal';

export function Layout() {
  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col font-sans antialiased selection:bg-[#c5a059] selection:text-black overflow-x-hidden">
      <Navbar />
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-[#080808] px-3 py-4 sm:px-4 sm:py-6 lg:px-8 lg:py-8">
          <div className="w-full space-y-6">
            <Outlet />
          </div>
        </main>
      </div>
      <DatabaseConfigModal />
    </div>
  );
}
