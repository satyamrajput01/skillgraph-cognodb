// src/components/common/DatabaseConfigModal.tsx
import React, { useState } from 'react';
import { X, Database, CheckCircle2, AlertCircle, RefreshCw, Sparkles, ExternalLink, ShieldCheck } from 'lucide-react';
import { useDatabase } from '../../context/DatabaseContext';

export function DatabaseConfigModal() {
  const { health, isModalOpen, setIsModalOpen, isRetrying, isSeeding, retryConnection, seedDatabase } = useDatabase();
  const [seedSuccessMsg, setSeedSuccessMsg] = useState<string | null>(null);

  if (!isModalOpen) return null;

  const handleSeed = async () => {
    setSeedSuccessMsg(null);
    const success = await seedDatabase();
    if (success) {
      setSeedSuccessMsg('Database seeded successfully with realistic students, skills, projects, and companies!');
    }
  };

  const isConnected = health?.database === 'connected';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div
        className="w-full max-w-xl rounded-2xl border border-white/10 bg-[#111111] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#141414]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#c5a059]">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif text-base font-semibold text-white">CognoDB Graph Database Engine</h3>
              <p className="text-xs text-white/50">Bolt 5.x connection and schema lifecycle</p>
            </div>
          </div>
          <button
            onClick={() => setIsModalOpen(false)}
            className="p-1.5 text-white/40 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 text-sm text-white/80">
          {/* Status Box */}
          <div
            className={`rounded-xl border p-4 flex items-start gap-3.5 ${
              isConnected
                ? 'border-emerald-500/25 bg-emerald-950/20 text-emerald-300'
                : 'border-[#c5a059]/30 bg-[#c5a059]/5 text-[#c5a059]'
            }`}
          >
            {isConnected ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="h-5 w-5 text-[#c5a059] shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-medium text-sm text-white">
                {isConnected
                  ? 'Connected to CognoDB Cloud Instance'
                  : 'CognoDB Database Unavailable'}
              </p>
              <p className="text-xs text-white/60 mt-1 leading-relaxed">
                {isConnected
                  ? `Active Bolt connection verified at ${health?.details?.uri || 'cloud cluster'}. Running parameterized openCypher queries.`
                  : 'The application is configured to query CognoDB directly. If disconnected, please verify COGNODB_URI and COGNODB_PASSWORD credentials or click Retry below.'}
              </p>
            </div>
          </div>

          {/* Quick Setup Instructions */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/40">
              Connecting Your CognoDB Instance
            </h4>
            <ol className="space-y-2 text-xs text-white/70 list-decimal list-inside leading-relaxed bg-[#0a0a0a] p-4 rounded-xl border border-white/5">
              <li>
                Sign up at{' '}
                <a
                  href="https://cognodb.cloud"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#c5a059] hover:underline inline-flex items-center gap-0.5"
                >
                  cognodb.cloud <ExternalLink className="h-3 w-3" />
                </a>{' '}
                and create a free C0 instance.
              </li>
              <li>Copy the connection URI (e.g. <code className="text-[#c5a059]">bolt+s://...</code>) and generated password.</li>
              <li>Set <code className="text-[#c5a059]">COGNODB_URI</code> and <code className="text-[#c5a059]">COGNODB_PASSWORD</code> in your environment.</li>
              <li>Click <strong>Seed Database</strong> below to populate the full career graph!</li>
            </ol>
          </div>

          {seedSuccessMsg && (
            <div className="p-3 rounded-lg border border-emerald-500/30 bg-emerald-950/30 text-emerald-300 text-xs flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              {seedSuccessMsg}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => retryConnection()}
              disabled={isRetrying}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-white/80 hover:bg-white/10 hover:text-white disabled:opacity-50 transition-colors"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isRetrying ? 'animate-spin' : ''}`} />
              {isRetrying ? 'Checking Connection...' : 'Verify Connectivity'}
            </button>

            <button
              onClick={handleSeed}
              disabled={isSeeding}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#c5a059] text-xs font-semibold text-black hover:bg-[#d4b26f] disabled:opacity-50 transition-all shadow-sm"
            >
              <Sparkles className={`h-3.5 w-3.5 ${isSeeding ? 'animate-spin' : ''}`} />
              {isSeeding ? 'Seeding Graph...' : 'Seed Database'}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-white/10 bg-[#0a0a0a] flex items-center justify-between text-xs text-white/40">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#c5a059]" />
            Zero database credentials exposed to browser
          </span>
          <button
            onClick={() => setIsModalOpen(false)}
            className="text-white/60 hover:text-white"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

