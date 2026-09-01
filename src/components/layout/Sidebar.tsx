// src/components/layout/Sidebar.tsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  Target,
  FolderGit2,
  Building2,
  Share2,
  Terminal,
  Info,
  GraduationCap
} from 'lucide-react';
import { useStudent } from '../../context/StudentContext';

export function Sidebar() {
  const { selectedStudent } = useStudent();

  const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/career-explorer', label: 'Career Explorer', icon: Compass },
    { to: '/skill-gap', label: 'Skill Gap Analysis', icon: Target },
    { to: '/projects', label: 'Projects & Tech', icon: FolderGit2 },
    { to: '/companies', label: 'Company Match', icon: Building2 },
    { to: '/graph', label: 'Graph Explorer', icon: Share2 },
    { to: '/cypher-lab', label: 'Cypher Queries', icon: Terminal },
    { to: '/about', label: 'Architecture & Model', icon: Info }
  ];

  return (
    <aside className="hidden lg:flex w-64 border-r border-white/5 bg-[#0a0a0a] flex-col justify-between shrink-0 h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto">
      {/* Navigation Links */}
      <div className="p-4 space-y-1">
        <div className="px-3 py-2 text-[10px] font-mono font-semibold tracking-[0.2em] text-white/30 uppercase">
          Graph Intelligence
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-white/5 text-white border border-white/10 font-semibold shadow-sm'
                    : 'text-white/50 hover:text-white hover:bg-white/[0.02]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-3">
                    <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#c5a059]' : 'text-white/40'}`} />
                    <span>{item.label}</span>
                  </div>
                  {isActive && <div className="h-1.5 w-1.5 rounded-full bg-[#c5a059]" />}
                </>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Selected Student Mini Profile Card */}
      {selectedStudent && (
        <div className="p-4 border-t border-white/5">
          <div className="rounded-xl border border-white/10 bg-[#121212] p-3.5 flex items-center gap-3 shadow-sm">
            <div className="h-9 w-9 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/40 flex items-center justify-center text-[#c5a059] font-bold text-sm shrink-0 overflow-hidden">
              {selectedStudent.avatarUrl ? (
                <img
                  src={selectedStudent.avatarUrl}
                  alt={selectedStudent.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <GraduationCap className="h-5 w-5" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate">{selectedStudent.name}</p>
              <p className="text-[11px] text-white/50 truncate">{selectedStudent.university}</p>
              <span className="inline-block mt-0.5 text-[10px] px-1.5 py-0.2 rounded bg-white/5 text-[#c5a059] font-mono border border-white/5">
                Year {selectedStudent.year} • {selectedStudent.branch.split(' ')[0]}
              </span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

