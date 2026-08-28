// src/pages/CompaniesPage.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Search,
  MapPin,
  Users,
  Briefcase,
  Sparkles,
  ArrowRight,
  Share2,
  Terminal,
  TrendingUp
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import { companyApi } from '../services/companyApi';
import { StudentCompanyMatch } from '../types';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorState } from '../components/common/ErrorState';
import { Badge } from '../components/common/Badge';
import { CypherDrawer } from '../components/common/CypherDrawer';

export function CompaniesPage() {
  const navigate = useNavigate();
  const { selectedStudent, isLoading: isStudentLoading, error: studentError, refreshStudents } = useStudent();

  const [matches, setMatches] = useState<StudentCompanyMatch[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCypherOpen, setIsCypherOpen] = useState(false);

  useEffect(() => {
    async function loadCompanyMatches() {
      if (!selectedStudent) {
        if (!isStudentLoading) {
          setIsLoading(false);
        }
        return;
      }
      try {
        setIsLoading(true);
        setError(null);
        const data = await companyApi.getStudentMatchingCompanies(selectedStudent.id);
        setMatches(data);
      } catch (err: any) {
        console.error('Failed to load company matches:', err);
        setError(err.message || 'Unable to fetch company graph matches.');
      } finally {
        setIsLoading(false);
      }
    }

    loadCompanyMatches();
  }, [selectedStudent, isStudentLoading]);

  const filteredCompanies = matches.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isStudentLoading || (isLoading && selectedStudent)) {
    return <LoadingSpinner message="Traversing 4-hop graph to match hiring companies..." fullHeight />;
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
            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 inline-flex items-center gap-1.5">
              <Building2 className="h-3 w-3" />
              4-Hop Traversal: Student → Skill → JobRole → Company
            </span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-white tracking-tight">
            Company Match Intelligence
          </h1>
          <p className="text-xs text-white/50 mt-1">
            Companies hiring for roles that directly match {selectedStudent?.name}&apos;s verified skill graph.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCypherOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/70 hover:text-white transition-colors"
          >
            <Terminal className="h-3.5 w-3.5 text-[#c5a059]" />
            Inspect 4-Hop Cypher
          </button>
        </div>
      </div>

      {/* Search Filter Bar */}
      <div className="flex items-center gap-3 bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 shadow-sm max-w-md">
        <Search className="h-4 w-4 text-white/40" />
        <input
          type="text"
          placeholder="Filter by company name, industry, location..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-transparent text-xs text-white placeholder-white/30 focus:outline-none w-full"
        />
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCompanies.map((company) => (
          <div
            key={company.id}
            className="rounded-2xl border border-white/10 bg-[#111111] p-6 flex flex-col justify-between hover:border-white/20 transition-all shadow-sm space-y-5"
          >
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">{company.name}</h3>
                  <div className="flex items-center gap-3 text-xs text-white/50 mt-1">
                    <span>{company.industry}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-white/40" />
                      {company.location}
                    </span>
                  </div>
                </div>
                <Badge variant="rose" size="sm">
                  {company.totalSkillPoints} Match Pts
                </Badge>
              </div>

              {/* Status & Size */}
              <div className="flex items-center gap-3 text-xs text-white/60">
                <span className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-white/40" />
                  {company.size}
                </span>
                <Badge variant="success" size="sm">
                  {company.hiringStatus}
                </Badge>
              </div>

              {/* Matching Roles */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block flex items-center gap-1">
                  <Briefcase className="h-3 w-3 text-[#c5a059]" />
                  Open Positions Matching Your Skills:
                </span>
                <div className="space-y-2">
                  {company.matchingRoles.map((role) => (
                    <div
                      key={role.roleId}
                      className="p-2.5 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-xs font-semibold text-white">{role.roleTitle}</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {role.matchedSkills.map((sk) => (
                            <span
                              key={sk}
                              className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 font-mono"
                            >
                              ✓ {sk}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Badge variant="gold" size="sm">
                        {role.demand}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <button
                onClick={() => navigate(`/graph?type=Company&id=${company.id}`)}
                className="flex items-center gap-1 text-xs text-white/50 hover:text-white transition-colors"
              >
                <Share2 className="h-3.5 w-3.5 text-[#c5a059]" />
                View in Graph
              </button>

              <button
                onClick={() => navigate(`/career-explorer`)}
                className="flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#c5a059]/10 hover:bg-[#c5a059]/20 border border-[#c5a059]/30 text-xs font-semibold text-[#c5a059] transition-colors"
              >
                Explore Roles
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cypher Drawer */}
      <CypherDrawer
        isOpen={isCypherOpen}
        onClose={() => setIsCypherOpen(false)}
        title="4-Hop Company Match Query"
        hopsCount={4}
        query={`MATCH (s:Student {id: $studentId})-[has:HAS_SKILL]->(skill:Skill)
MATCH (skill)-[:REQUIRED_FOR]->(role:JobRole)
MATCH (role)-[h:HIRES_FOR]->(comp:Company)

WITH comp, role, h, collect(DISTINCT skill.name) AS matchedSkills, count(DISTINCT skill) AS matchedCount

WITH comp, collect({
    roleId: role.id,
    roleTitle: role.title,
    demand: h.demand,
    matchedSkills: matchedSkills,
    matchedCount: matchedCount
}) AS matchingRoles, sum(matchedCount) AS totalSkillPoints

RETURN
    comp.id AS id,
    comp.name AS name,
    comp.industry AS industry,
    comp.location AS location,
    comp.size AS size,
    comp.hiringStatus AS hiringStatus,
    matchingRoles,
    totalSkillPoints
ORDER BY totalSkillPoints DESC`}
        params={{ studentId: selectedStudent?.id || 'STU001' }}
        explanation="This 4-hop openCypher query starts at the Student, finds all verified HAS_SKILL relationships, branches to REQUIRED_FOR job roles, and connects directly through HIRES_FOR relationships to Hiring Companies, ranking companies by aggregate skill alignment."
        relationalJoinEquivalent={`SELECT 
  c.id, c.name, c.industry, c.location,
  COUNT(DISTINCT s_sk.skill_id) AS total_skill_points
FROM students stu
JOIN student_skills s_sk ON s_sk.student_id = stu.id
JOIN role_skills r_sk ON r_sk.skill_id = s_sk.skill_id
JOIN job_roles jr ON jr.id = r_sk.role_id
JOIN company_roles cr ON cr.role_id = jr.id
JOIN companies c ON c.id = cr.company_id
WHERE stu.id = 'STU001'
GROUP BY c.id, c.name, c.industry, c.location
ORDER BY total_skill_points DESC;`}
      />
    </div>
  );
}

