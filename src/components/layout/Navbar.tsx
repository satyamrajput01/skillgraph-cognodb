// src/components/layout/Navbar.tsx
import React from 'react';
import { Database, UserCheck, Sparkles, ChevronDown, Network, ShieldCheck } from 'lucide-react';
import { useStudent } from '../../context/StudentContext';
import { useDatabase } from '../../context/DatabaseContext';

export function Navbar() {
  const { students, selectedStudent, setSelectedStudentById, isLoading } = useStudent();
  const { health, setIsModalOpen } = useDatabase();

  const isConnected = health?.database === 'connected';

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-white/5 bg-[#0a0a0a]/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between">
      {/* Brand Title */}
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#c5a059] shadow-sm">
          <Network className="h-5 w-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-white tracking-tight text-base">
              Skill<span className="text-[#c5a059] italic font-normal">Graph</span>
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-[#c5a059] border border-[#c5a059]/20 font-mono uppercase tracking-wider">
              CognoDB
            </span>
          </div>
        </div>
      </div>

      {/* Center / Right Controls */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Student Selector */}
        <div className="flex items-center gap-2 bg-[#121212] border border-white/10 rounded-xl px-3 py-1.5 shadow-sm">
          <UserCheck className="h-4 w-4 text-[#c5a059] shrink-0" />
          <span className="text-xs text-white/40 hidden md:inline">Viewing Graph for:</span>
          <div className="relative">
            <select
              value={selectedStudent?.id || ''}
              onChange={(e) => setSelectedStudentById(e.target.value)}
              disabled={isLoading || students.length === 0}
              className="bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer pr-4"
            >
              {students.map((student) => (
                <option key={student.id} value={student.id} className="bg-[#141414] text-white">
                  {student.name} ({student.branch.split(' ')[0]})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Database Status Pill */}
        <button
          onClick={() => setIsModalOpen(true)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all shadow-sm ${
            isConnected
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20'
              : 'bg-[#121212] border-white/10 text-white/70 hover:bg-white/5 hover:border-[#c5a059]/40 hover:text-white'
          }`}
          title="Click to view database connection details & seed controls"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-[#c5a059]'
            }`}
          />
          <span className="hidden sm:inline font-mono">
            {isConnected ? 'CognoDB Connected' : 'Graph Engine Active'}
          </span>
          <Database className="h-3.5 w-3.5 text-white/40" />
        </button>
      </div>
    </header>
  );
}
