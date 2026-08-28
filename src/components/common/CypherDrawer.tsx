// src/components/common/CypherDrawer.tsx
import React, { useState } from 'react';
import { Terminal, Copy, Check, X, Layers, Code, Zap, Database } from 'lucide-react';

interface CypherDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  query: string;
  params?: Record<string, any>;
  explanation: string;
  hopsCount?: number;
  relationalJoinEquivalent?: string;
}

export function CypherDrawer({
  isOpen,
  onClose,
  title,
  query,
  params = {},
  explanation,
  hopsCount = 2,
  relationalJoinEquivalent
}: CypherDrawerProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'cypher' | 'explanation' | 'relational'>('cypher');

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(query);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="w-full max-w-2xl bg-[#0f0f0f] border-l border-white/10 h-full flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#141414]">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#c5a059]">
              <Terminal className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-semibold text-white text-base">{title}</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#c5a059] font-mono">
                  {hopsCount}-Hop Traversal
                </span>
              </div>
              <p className="text-xs text-white/40">openCypher Query Execution Inspector</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/40 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10 bg-[#0a0a0a] px-6 pt-2 gap-6">
          <button
            onClick={() => setActiveTab('cypher')}
            className={`pb-2.5 text-xs font-medium transition-colors border-b-2 flex items-center gap-1.5 ${
              activeTab === 'cypher'
                ? 'border-[#c5a059] text-[#c5a059]'
                : 'border-transparent text-white/40 hover:text-white'
            }`}
          >
            <Code className="h-3.5 w-3.5" />
            Cypher Query & Params
          </button>
          <button
            onClick={() => setActiveTab('explanation')}
            className={`pb-2.5 text-xs font-medium transition-colors border-b-2 flex items-center gap-1.5 ${
              activeTab === 'explanation'
                ? 'border-[#c5a059] text-[#c5a059]'
                : 'border-transparent text-white/40 hover:text-white'
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            Query Rationale
          </button>
          {relationalJoinEquivalent && (
            <button
              onClick={() => setActiveTab('relational')}
              className={`pb-2.5 text-xs font-medium transition-colors border-b-2 flex items-center gap-1.5 ${
                activeTab === 'relational'
                  ? 'border-[#c5a059] text-[#c5a059]'
                  : 'border-transparent text-white/40 hover:text-white'
              }`}
            >
              <Database className="h-3.5 w-3.5" />
              Relational SQL Comparison
            </button>
          )}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'cypher' && (
            <>
              {/* Cypher Code Box */}
              <div>
                <div className="flex items-center justify-between pb-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">PARAMETERIZED CYPHER</span>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-xs text-[#c5a059] hover:text-[#d4b26f] font-medium"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied' : 'Copy Cypher'}
                  </button>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#080808] p-4 font-mono text-xs text-emerald-400/90 leading-relaxed overflow-x-auto selection:bg-[#c5a059] selection:text-black">
                  <pre>{query.trim()}</pre>
                </div>
              </div>

              {/* Parameters Box */}
              {Object.keys(params).length > 0 && (
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 block pb-2">BOUND PARAMETERS</span>
                  <div className="rounded-xl border border-white/10 bg-[#080808] p-3 font-mono text-xs text-[#c5a059]">
                    <pre>{JSON.stringify(params, null, 2)}</pre>
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'explanation' && (
            <div className="space-y-4 text-xs text-white/80 leading-relaxed">
              <div className="rounded-xl border border-[#c5a059]/20 bg-[#c5a059]/5 p-4 text-[#c5a059]">
                <strong>Why Graph Traversal Excels Here:</strong> This query traverses across {hopsCount} typed relationship hops without needing Cartesian product index scans.
              </div>
              <p className="text-white/70 leading-relaxed">{explanation}</p>
            </div>
          )}

          {activeTab === 'relational' && relationalJoinEquivalent && (
            <div className="space-y-4">
              <div className="rounded-xl border border-amber-500/20 bg-amber-950/20 p-4 text-amber-200 text-xs">
                <strong>Relational Cost Note:</strong> A traditional SQL database would require joining 4–6 separate junction tables with foreign key cascades, whereas CognoDB traverses direct pointer relationships in memory.
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 block pb-2">EQUIVALENT RELATIONAL SQL</span>
                <div className="rounded-xl border border-white/10 bg-[#080808] p-4 font-mono text-xs text-amber-300/90 leading-relaxed overflow-x-auto">
                  <pre>{relationalJoinEquivalent.trim()}</pre>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-[#0a0a0a] flex items-center justify-between text-xs text-white/40">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span>Connected over Bolt 5.x protocol</span>
          </div>
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium border border-white/10"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

