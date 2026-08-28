// src/pages/CareerExplorerPage.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Compass,
  Search,
  Briefcase,
  Building2,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Share2,
  Terminal,
  DollarSign
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import { careerApi } from '../services/careerApi';
import { CareerRecommendation } from '../types';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorState } from '../components/common/ErrorState';
import { Badge } from '../components/common/Badge';
import { CypherDrawer } from '../components/common/CypherDrawer';

export function CareerExplorerPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { selectedStudent, isLoading: isStudentLoading, error: studentError, refreshStudents } = useStudent();

  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCypherOpen, setIsCypherOpen] = useState(false);

  useEffect(() => {
    async function loadCareers() {
      if (!selectedStudent) {
        if (!isStudentLoading) {
          setIsLoading(false);
        }
        return;
      }
      try {
        setIsLoading(true);
        setError(null);
        const data = await careerApi.getRecommendations(selectedStudent.id);
        setRecommendations(data);
      } catch (err: any) {
        console.error('Failed to load career paths:', err);
        setError(err.message || 'Unable to retrieve career recommendations.');
      } finally {
        setIsLoading(false);
      }
    }

    loadCareers();
  }, [selectedStudent, isStudentLoading]);

  const filteredRoles = recommendations.filter((r) =>
    r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isStudentLoading || (isLoading && selectedStudent)) {
    return <LoadingSpinner message="Calculating graph paths to career job roles..." fullHeight />;
  }

  if (studentError) {
    return (
      <ErrorState
        title="Student Knowledge Base Unavailable"
        message={studentError}
        onRetry={refreshStudents}
      />
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => window.location.reload()} />;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#c5a059]/10 text-[#c5a059] border border-[#c5a059]/20 inline-flex items-center gap-1.5">
              <Compass className="h-3 w-3" />
              Graph Traversal: Student → Skill → JobRole
            </span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-white tracking-tight">Career Explorer</h1>
          <p className="text-xs text-white/50 mt-1">
            Discover target career roles ranked by your current skill graph proximity.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCypherOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/70 hover:text-white transition-colors"
          >
            <Terminal className="h-3.5 w-3.5 text-[#c5a059]" />
            Inspect Career Cypher
          </button>
        </div>
      </div>

      {/* Search Filter Bar */}
      <div className="flex items-center gap-3 bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 shadow-sm max-w-md">
        <Search className="h-4 w-4 text-white/40" />
        <input
          type="text"
          placeholder="Filter by role title or keywords (e.g. React, DevOps)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-transparent text-xs text-white placeholder-white/30 focus:outline-none w-full"
        />
      </div>

      {/* Roles Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRoles.map((role) => {
          const matchVariant =
            role.matchPercentage >= 75
              ? 'success'
              : role.matchPercentage >= 50
              ? 'warning'
              : 'default';

          return (
            <div
              key={role.id}
              className="rounded-2xl border border-white/10 bg-[#111111] p-6 flex flex-col justify-between hover:border-white/20 transition-all shadow-sm space-y-5"
            >
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-white/40 font-mono uppercase tracking-wider block mb-1">
                      {role.level}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-white">{role.title}</h3>
                  </div>
                  <div className="text-right">
                    <Badge variant={matchVariant as any} size="md">
                      <TrendingUp className="h-3.5 w-3.5" />
                      {role.matchPercentage}% Match
                    </Badge>
                    <span className="text-[10px] font-mono text-white/40 block mt-1">
                      {role.matchedCount} of {role.totalRequired} skills
                    </span>
                  </div>
                </div>

                <p className="text-xs text-white/60 leading-relaxed">{role.description}</p>

                {/* Metrics */}
                <div className="flex flex-wrap items-center gap-4 py-2 border-y border-white/10 text-xs text-white/60">
                  <span className="flex items-center gap-1 text-[#c5a059] font-medium">
                    <DollarSign className="h-3.5 w-3.5" />
                    {role.averageSalary}
                  </span>
                  <span className="flex items-center gap-1 text-white/60">
                    <Briefcase className="h-3.5 w-3.5 text-[#c5a059]" />
                    {role.openPositions} open listings
                  </span>
                </div>

                {/* Matching & Missing Skills */}
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-emerald-400 font-medium block mb-1 text-[11px]">
                      Acquired Skills ({role.matchedSkillNames.length}):
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {role.matchedSkillNames.map((sk) => (
                        <span
                          key={sk}
                          className="px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 text-[10px] font-mono"
                        >
                          ✓ {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  {role.missingSkillNames.length > 0 && (
                    <div>
                      <span className="text-[#c5a059] font-medium block mb-1 text-[11px]">
                        Skills to Develop ({role.missingSkillNames.length}):
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {role.missingSkillNames.map((sk) => (
                          <span
                            key={sk}
                            className="px-2 py-0.5 rounded bg-[#c5a059]/10 border border-[#c5a059]/20 text-[#c5a059] text-[10px] font-mono"
                          >
                            ○ {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Connected Companies */}
                  {role.topHiringCompanies.length > 0 && (
                    <div className="pt-1">
                      <span className="text-white/50 font-medium block mb-1 flex items-center gap-1 text-[11px]">
                        <Building2 className="h-3.5 w-3.5 text-rose-400" />
                        Hiring Companies:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {role.topHiringCompanies.map((comp) => (
                          <span
                            key={comp}
                            className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/80 text-[10px]"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-3 border-t border-white/10 gap-3">
                <button
                  onClick={() => navigate(`/graph?type=JobRole&id=${role.id}`)}
                  className="flex items-center gap-1 text-xs text-white/50 hover:text-white transition-colors"
                >
                  <Share2 className="h-3.5 w-3.5 text-[#c5a059]" />
                  View in Graph
                </button>

                <button
                  onClick={() => navigate(`/skill-gap?roleId=${role.id}`)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#c5a059] hover:bg-[#d4b26f] text-xs font-semibold text-black shadow-sm transition-all"
                >
                  Perform Skill Gap Analysis
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Cypher Drawer */}
      <CypherDrawer
        isOpen={isCypherOpen}
        onClose={() => setIsCypherOpen(false)}
        title="Career Path Multi-Hop Traversal"
        hopsCount={2}
        query={`MATCH (role:JobRole)
OPTIONAL MATCH (requiredSkill:Skill)-[req:REQUIRED_FOR]->(role)
WITH role, collect(requiredSkill) AS allRequiredSkills, count(requiredSkill) AS totalRequired

OPTIONAL MATCH (s:Student {id: $studentId})-[has:HAS_SKILL]->(matchedSkill:Skill)-[:REQUIRED_FOR]->(role)
WITH role, allRequiredSkills, totalRequired, collect(matchedSkill) AS matchedSkills, count(matchedSkill) AS matchedCount

OPTIONAL MATCH (role)-[h:HIRES_FOR]->(comp:Company)
WITH role, allRequiredSkills, totalRequired, matchedSkills, matchedCount, collect(DISTINCT comp.name) AS topHiringCompanies

RETURN
    role.id AS id,
    role.title AS title,
    role.level AS level,
    role.averageSalary AS averageSalary,
    totalRequired,
    matchedCount,
    [sk IN matchedSkills | sk.name] AS matchedSkillNames,
    [sk IN allRequiredSkills WHERE NOT sk.id IN [m IN matchedSkills | m.id] | sk.name] AS missingSkillNames,
    topHiringCompanies,
    round((toFloat(matchedCount) / toFloat(totalRequired)) * 100) AS matchPercentage
ORDER BY matchPercentage DESC`}
        params={{ studentId: selectedStudent?.id || 'STU001' }}
        explanation="This query finds all Job Roles in the graph, intersects their required skills with the student's acquired skills, computes the match percentage, and pulls all companies hiring for each role via HIRES_FOR."
      />
    </div>
  );
}

