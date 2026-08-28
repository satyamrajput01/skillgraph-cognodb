// src/components/layout/Layout.tsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { DatabaseConfigModal } from '../common/DatabaseConfigModal';

export function Layout() {
  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col font-sans antialiased selection:bg-[#c5a059] selection:text-black">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-[#080808] p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            <Outlet />
          </div>
        </main>
      </div>
      <DatabaseConfigModal />
    </div>
  );
}
