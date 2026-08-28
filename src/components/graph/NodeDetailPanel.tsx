// src/components/graph/NodeDetailPanel.tsx
import React from 'react';
import { X, ExternalLink, ArrowRight, BookOpen, Briefcase, Building, Code2, FolderGit2, User } from 'lucide-react';
import { GraphNode } from '../../types';
import { Badge } from '../common/Badge';

interface NodeDetailPanelProps {
  node: GraphNode | null;
  onClose: () => void;
  onNavigateToEntity?: (type: string, id: string) => void;
}

export function NodeDetailPanel({
  node,
  onClose,
  onNavigateToEntity
}: NodeDetailPanelProps) {
  if (!node) return null;

  const typeConfig: Record<string, { color: string; icon: React.ReactNode; label: string }> = {
    Student: { color: 'gold', icon: <User className="h-4 w-4" />, label: 'Student Profile' },
    Skill: { color: 'success', icon: <BookOpen className="h-4 w-4" />, label: 'Technical Skill' },
    Project: { color: 'warning', icon: <FolderGit2 className="h-4 w-4" />, label: 'Portfolio Project' },
    Technology: { color: 'cyan', icon: <Code2 className="h-4 w-4" />, label: 'Framework / Tech' },
    JobRole: { color: 'purple', icon: <Briefcase className="h-4 w-4" />, label: 'Career Role' },
    Company: { color: 'rose', icon: <Building className="h-4 w-4" />, label: 'Hiring Company' }
  };

  const currentConfig = typeConfig[node.type] || {
    color: 'default',
    icon: <BookOpen className="h-4 w-4" />,
    label: node.type
  };

  const p = node.properties || {};

  return (
    <div className="w-80 border-l border-white/10 bg-[#111111]/95 backdrop-blur-md h-full flex flex-col shadow-2xl p-5 overflow-y-auto animate-in slide-in-from-right duration-200">
      {/* Header */}
      <div className="flex items-start justify-between pb-4 border-b border-white/10">
        <div>
          <Badge variant={currentConfig.color as any} size="sm">
            <span className="flex items-center gap-1">
              {currentConfig.icon}
              {currentConfig.label}
            </span>
          </Badge>
          <h3 className="mt-2 font-serif text-base font-bold text-white">{node.label}</h3>
          <p className="text-[10px] font-mono text-white/40">ID: {node.id}</p>
        </div>
        <button
          onClick={onClose}
          className="p-1 text-white/40 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Body Properties */}
      <div className="py-4 space-y-4 text-xs text-white/80 flex-1">
        {node.type === 'Student' && (
          <>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">University</span>
              <p className="font-medium text-white">{p.university || 'N/A'}</p>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Branch & Year</span>
              <p className="font-medium text-white">
                {p.branch || 'N/A'} • Year {p.year || 3}
              </p>
            </div>
            {p.bio && (
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Biography</span>
                <p className="text-white/70 leading-relaxed">{p.bio}</p>
              </div>
            )}
          </>
        )}

        {node.type === 'Skill' && (
          <>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Category</span>
              <p className="font-medium text-white">{p.category || 'General'}</p>
            </div>
            {p.description && (
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Description</span>
                <p className="text-white/70 leading-relaxed">{p.description}</p>
              </div>
            )}
          </>
        )}

        {node.type === 'JobRole' && (
          <>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Career Level</span>
              <p className="font-medium text-white">{p.level || 'Entry - Mid Level'}</p>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Industry Salary Range</span>
              <p className="font-medium text-[#c5a059]">{p.averageSalary || '$85,000 - $120,000'}</p>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Market Demand</span>
              <p className="font-medium text-white">{p.openPositions || 30}+ open positions</p>
            </div>
            {p.description && (
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Overview</span>
                <p className="text-white/70 leading-relaxed">{p.description}</p>
              </div>
            )}
          </>
        )}

        {node.type === 'Project' && (
          <>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Difficulty</span>
              <Badge
                variant={
                  p.difficulty === 'Advanced'
                    ? 'rose'
                    : p.difficulty === 'Intermediate'
                    ? 'amber'
                    : 'info'
                }
              >
                {p.difficulty || 'Intermediate'}
              </Badge>
            </div>
            {p.description && (
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Overview</span>
                <p className="text-white/70 leading-relaxed">{p.description}</p>
              </div>
            )}
          </>
        )}

        {node.type === 'Company' && (
          <>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Industry</span>
              <p className="font-medium text-white">{p.industry || 'Technology'}</p>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Locations</span>
              <p className="font-medium text-white">{p.location || 'Bengaluru / Global'}</p>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Company Size</span>
              <p className="font-medium text-white">{p.size || '1,000+ employees'}</p>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Hiring Status</span>
              <Badge variant="success">{p.hiringStatus || 'Actively Hiring'}</Badge>
            </div>
          </>
        )}

        {node.type === 'Technology' && (
          <>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Category</span>
              <p className="font-medium text-white">{p.category || 'Framework'}</p>
            </div>
            {p.description && (
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-0.5">Description</span>
                <p className="text-white/70 leading-relaxed">{p.description}</p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer Navigation */}
      {onNavigateToEntity && (
        <div className="pt-4 border-t border-white/10">
          <button
            onClick={() => onNavigateToEntity(node.type, node.id)}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-2 text-xs font-medium text-white transition-colors"
          >
            Explore Related View
            <ArrowRight className="h-3.5 w-3.5 text-[#c5a059]" />
          </button>
        </div>
      )}
    </div>
  );
}

