// src/pages/SkillGapPage.tsx
import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Target,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Share2,
  Terminal,
  BookOpen,
  Layers,
  GraduationCap
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import { careerApi } from '../services/careerApi';
import { JobRole, SkillGapAnalysis } from '../types';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorState } from '../components/common/ErrorState';
import { Badge } from '../components/common/Badge';
import { CypherDrawer } from '../components/common/CypherDrawer';

export function SkillGapPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { students, selectedStudent, setSelectedStudentById, isLoading: isStudentLoading, error: studentError, refreshStudents } = useStudent();

  const [roles, setRoles] = useState<JobRole[]>([]);
  const [selectedRoleId, setSelectedRoleId] = useState<string>(
    searchParams.get('roleId') || 'ROLE001'
  );
  const [analysis, setAnalysis] = useState<SkillGapAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCypherOpen, setIsCypherOpen] = useState(false);

  // Load all available roles for the dropdown
  useEffect(() => {
    async function loadRoles() {
      try {
        const data = await careerApi.getAllRoles();
        setRoles(data || []);
        if (!searchParams.get('roleId') && data && data.length > 0) {
          setSelectedRoleId(data[0].id);
        }
      } catch (err) {
        console.error('Failed to load roles list:', err);
      }
    }
    loadRoles();
  }, [searchParams]);

  // Load Skill Gap Analysis for (Student + Role)
  useEffect(() => {
    async function loadAnalysis() {
      if (!selectedStudent || !selectedRoleId) {
        if (!isStudentLoading) {
          setIsLoading(false);
        }
        return;
      }
      try {
        setIsLoading(true);
        setError(null);
        const data = await careerApi.getSkillGap(selectedRoleId, selectedStudent.id);
        setAnalysis(data);
      } catch (err: any) {
        console.error('Failed to load skill gap analysis:', err);
        setError(err.message || 'Unable to compute skill gap analysis.');
      } finally {
        setIsLoading(false);
      }
    }

    loadAnalysis();
  }, [selectedStudent, selectedRoleId, isStudentLoading]);

  const handleRoleChange = (newRoleId: string) => {
    setSelectedRoleId(newRoleId);
    setSearchParams({ roleId: newRoleId });
  };

  const ownedSkills = analysis?.skills.filter((s) => s.hasSkill) || [];
  const missingSkills = analysis?.skills.filter((s) => !s.hasSkill) || [];

  if (studentError) {
    return (
      <ErrorState
        title="Student Knowledge Base Unavailable"
        message={studentError}
        onRetry={refreshStudents}
      />
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#c5a059]/10 text-[#c5a059] border border-[#c5a059]/20 inline-flex items-center gap-1.5">
              <Target className="h-3 w-3" />
              Graph Query: JobRole ← REQUIRED_FOR — Skill (Left Join Student)
            </span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-white tracking-tight">
            Skill Gap Analysis
          </h1>
          <p className="text-xs text-white/50 mt-1">
            Compare student competencies directly against target job role prerequisites.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCypherOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/70 hover:text-white transition-colors"
          >
            <Terminal className="h-3.5 w-3.5 text-[#c5a059]" />
            Inspect Skill-Gap Cypher
          </button>
        </div>
      </div>

      {/* Selectors Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#111111] border border-white/10 p-4 rounded-2xl shadow-sm">
        {/* Student Selector */}
        <div>
          <label className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-1.5">
            Target Student
          </label>
          <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-xl px-3 py-2">
            <GraduationCap className="h-4 w-4 text-[#c5a059]" />
            <select
              value={selectedStudent?.id || ''}
              onChange={(e) => setSelectedStudentById(e.target.value)}
              className="bg-transparent text-xs font-medium text-white focus:outline-none w-full cursor-pointer"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id} className="bg-[#141414] text-white">
                  {s.name} ({s.branch.split(' ')[0]})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Role Selector */}
        <div>
          <label className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-1.5">
            Target Job Role
          </label>
          <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-xl px-3 py-2">
            <Target className="h-4 w-4 text-purple-400" />
            <select
              value={selectedRoleId}
              onChange={(e) => handleRoleChange(e.target.value)}
              className="bg-transparent text-xs font-medium text-white focus:outline-none w-full cursor-pointer"
            >
              {roles.map((r) => (
                <option key={r.id} value={r.id} className="bg-[#141414] text-white">
                  {r.title} ({r.level})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {isLoading ? (
        <LoadingSpinner message="Performing openCypher skill gap calculations..." fullHeight />
      ) : error ? (
        <ErrorState message={error} onRetry={() => window.location.reload()} />
      ) : analysis ? (
        <>
          {/* Score Card Banner */}
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#111111] via-[#151412] to-[#111111] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-[10px] font-mono text-[#c5a059] tracking-wider uppercase">
                Readiness Evaluation
              </span>
              <h2 className="font-serif text-2xl font-bold text-white">
                {analysis.role.title} Profile Fit
              </h2>
              <p className="text-xs text-white/60 max-w-lg leading-relaxed">
                {selectedStudent?.name} currently satisfies{' '}
                <strong className="text-emerald-400 font-semibold">{analysis.ownedCount}</strong> of the{' '}
                <strong className="text-white font-semibold">{analysis.totalRequired}</strong> required
                competencies in the graph knowledge model.
              </p>
            </div>

            <div className="flex items-center gap-6 shrink-0">
              {/* Circular Match Metric */}
              <div className="flex flex-col items-center">
                <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-4 border-white/10 bg-black/60 shadow-inner">
                  <div
                    className={`font-serif text-3xl font-bold ${
                      analysis.matchPercentage >= 75
                        ? 'text-emerald-400'
                        : analysis.matchPercentage >= 50
                        ? 'text-[#c5a059]'
                        : 'text-white/50'
                    }`}
                  >
                    {analysis.matchPercentage}%
                  </div>
                  <span className="text-[10px] font-mono text-white/40 absolute bottom-3">Match</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="h-3.5 w-3.5 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-[8px] text-emerald-400 font-bold">
                    ✓
                  </span>
                  <span className="text-white/80">
                    <strong className="text-white">{analysis.ownedCount}</strong> Acquired Skills
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="h-3.5 w-3.5 rounded-full bg-[#c5a059]/20 border border-[#c5a059] flex items-center justify-center text-[8px] text-[#c5a059] font-bold">
                    ○
                  </span>
                  <span className="text-white/80">
                    <strong className="text-white">{analysis.totalRequired - analysis.ownedCount}</strong> Skills to
                    Develop
                  </span>
                </div>
                <button
                  onClick={() => navigate(`/graph?type=JobRole&id=${selectedRoleId}`)}
                  className="mt-2 text-xs text-[#c5a059] hover:text-[#d4b26f] flex items-center gap-1 font-medium transition-colors"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  View Role Neighborhood
                </button>
              </div>
            </div>
          </div>

          {/* Detailed Skill Breakdown: Acquired vs Missing */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Skills You Have */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="font-serif text-base font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  Skills You Have ({ownedSkills.length})
                </h3>
                <Badge variant="success">Satisfied</Badge>
              </div>

              <div className="space-y-3">
                {ownedSkills.map((sk) => (
                  <div
                    key={sk.skillId}
                    className="rounded-xl border border-emerald-500/20 bg-emerald-950/10 p-4 space-y-2 hover:border-emerald-500/40 transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif font-bold text-white text-sm">{sk.skillName}</h4>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-white/60">
                            {sk.category}
                          </span>
                        </div>
                        <p className="text-xs text-white/50 mt-0.5">{sk.description}</p>
                      </div>
                      <Badge variant="success" size="sm">
                        {sk.currentLevel || 'Verified'}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4 text-[11px] text-white/50 pt-1">
                      <span>Importance: <strong className="text-white">{sk.importance}</strong></span>
                      <span>Min Required: <strong className="text-white">{sk.minimumLevel}</strong></span>
                      {sk.years && <span>Experience: <strong className="text-white">{sk.years} yr</strong></span>}
                    </div>
                  </div>
                ))}

                {ownedSkills.length === 0 && (
                  <div className="p-8 text-center rounded-xl border border-white/10 bg-[#111111] text-white/40 text-xs">
                    No matching skills acquired for this role yet.
                  </div>
                )}
              </div>
            </div>

            {/* Skills to Develop (Gap) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="font-serif text-base font-bold text-white flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-[#c5a059]" />
                  Skills to Develop ({missingSkills.length})
                </h3>
                <Badge variant="gold">Action Required</Badge>
              </div>

              <div className="space-y-3">
                {missingSkills.map((sk) => (
                  <div
                    key={sk.skillId}
                    className="rounded-xl border border-[#c5a059]/20 bg-[#14120e] p-4 space-y-3 hover:border-[#c5a059]/40 transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif font-bold text-white text-sm">{sk.skillName}</h4>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-white/60">
                            {sk.category}
                          </span>
                        </div>
                        <p className="text-xs text-white/50 mt-0.5">{sk.description}</p>
                      </div>
                      <Badge variant={sk.importance === 'High' ? 'rose' : 'gold'} size="sm">
                        {sk.importance} Priority
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4 text-[11px] text-white/50">
                      <span>Target Level: <strong className="text-[#c5a059]">{sk.minimumLevel}</strong></span>
                      <span className="text-white/40 font-mono">ID: {sk.skillId}</span>
                    </div>

                    {/* Bridge / Related Skills from Graph Traversal */}
                    {sk.relatedSkills && sk.relatedSkills.length > 0 && (
                      <div className="pt-2 border-t border-white/10">
                        <span className="text-[11px] font-medium text-[#c5a059] block mb-1 flex items-center gap-1">
                          <Sparkles className="h-3 w-3" />
                          Recommended Bridge Skills (via RELATED_TO graph edges):
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {sk.relatedSkills.map((rel) => (
                            <span
                              key={rel.id}
                              className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[11px] text-white/70 flex items-center gap-1"
                              title={`${rel.type} (strength: ${Math.round(rel.strength * 100)}%)`}
                            >
                              <Layers className="h-2.5 w-2.5 text-[#c5a059]" />
                              {rel.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {missingSkills.length === 0 && (
                  <div className="p-8 text-center rounded-xl border border-emerald-500/20 bg-emerald-950/20 text-emerald-300 text-xs">
                    🎉 Outstanding! You have satisfied all prerequisites for {analysis.role.title}!
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      ) : null}

      {/* Cypher Drawer */}
      <CypherDrawer
        isOpen={isCypherOpen}
        onClose={() => setIsCypherOpen(false)}
        title="Skill Gap Traversal Query"
        hopsCount={2}
        query={`MATCH (role:JobRole {id: $roleId})
MATCH (skill:Skill)-[req:REQUIRED_FOR]->(role)
OPTIONAL MATCH (student:Student {id: $studentId})-[has:HAS_SKILL]->(skill)
OPTIONAL MATCH (skill)-[rel:RELATED_TO]-(related:Skill)

WITH role, skill, req, has, collect(DISTINCT {
  id: related.id,
  name: related.name,
  category: related.category,
  strength: rel.strength,
  type: rel.type
})[0..3] AS relatedSkills

RETURN
    skill.id AS skillId,
    skill.name AS skillName,
    skill.category AS category,
    req.importance AS importance,
    req.minimumLevel AS minimumLevel,
    (has IS NOT NULL) AS hasSkill,
    has.level AS currentLevel,
    relatedSkills
ORDER BY 
    CASE req.importance WHEN 'High' THEN 1 WHEN 'Medium' THEN 2 ELSE 3 END,
    skill.name ASC`}
        params={{
          roleId: selectedRoleId,
          studentId: selectedStudent?.id || 'STU001'
        }}
        explanation="This query traverses all REQUIRED_FOR skills connected to the target role, optionally matches the student's HAS_SKILL relationships to compute ownership and proficiency levels, and explores RELATED_TO edges to propose skill bridging recommendations."
      />
    </div>
  );
}

