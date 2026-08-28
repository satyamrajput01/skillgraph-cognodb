// src/pages/DashboardPage.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Compass,
  ArrowRight,
  Target,
  Share2,
  BookOpen,
  FolderGit2,
  Briefcase,
  Building2,
  CheckCircle2,
  Terminal,
  Layers
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import { graphApi } from '../services/graphApi';
import { studentApi } from '../services/studentApi';
import { careerApi } from '../services/careerApi';
import { GlobalStats, StudentSkill, StudentProject, CareerRecommendation } from '../types';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorState } from '../components/common/ErrorState';
import { Badge } from '../components/common/Badge';
import { CypherDrawer } from '../components/common/CypherDrawer';

export function DashboardPage() {
  const navigate = useNavigate();
  const { selectedStudent, isLoading: isStudentLoading, error: studentError, refreshStudents } = useStudent();

  const [stats, setStats] = useState<GlobalStats | null>(null);
  const [skills, setSkills] = useState<StudentSkill[]>([]);
  const [projects, setProjects] = useState<StudentProject[]>([]);
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isCypherOpen, setIsCypherOpen] = useState(false);

  useEffect(() => {
    async function loadDashboard() {
      if (!selectedStudent) {
        if (!isStudentLoading) {
          setIsLoading(false);
        }
        return;
      }
      try {
        setIsLoading(true);
        setError(null);

        const [statsData, skillsData, projectsData, recsData] = await Promise.all([
          graphApi.getStats(),
          studentApi.getSkills(selectedStudent.id),
          studentApi.getProjects(selectedStudent.id),
          careerApi.getRecommendations(selectedStudent.id)
        ]);

        setStats(statsData);
        setSkills(skillsData);
        setProjects(projectsData);
        setRecommendations(recsData);
      } catch (err: any) {
        console.error('Error loading dashboard:', err);
        setError(err.message || 'Failed to retrieve career graph statistics.');
      } finally {
        setIsLoading(false);
      }
    }

    loadDashboard();
  }, [selectedStudent, isStudentLoading]);

  if (isStudentLoading || (isLoading && selectedStudent)) {
    return <LoadingSpinner message="Calculating career graph metrics & skill matches..." fullHeight />;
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
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-[#111111] via-[#161410] to-[#111111] p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#c5a059]/10 text-[#c5a059] border border-[#c5a059]/20 inline-flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 text-[#c5a059]" />
              Career Knowledge Graph
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Career Intelligence Dashboard
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-white/60 leading-relaxed">
            Explore how {selectedStudent?.name}&apos;s verified skills connect to live portfolio projects, job roles, and hiring companies via CognoDB graph traversal.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigate('/career-explorer')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#c5a059] px-4 py-2.5 text-xs font-semibold text-black shadow-sm hover:bg-[#d4b26f] transition-all"
            >
              <Compass className="h-4 w-4" />
              Explore Career Paths
            </button>
            <button
              onClick={() => navigate('/graph')}
              className="inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-xs font-semibold text-white/90 hover:bg-white/10 transition-all"
            >
              <Share2 className="h-4 w-4 text-[#c5a059]" />
              Open Graph Visualizer
            </button>
            <button
              onClick={() => setIsCypherOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-xs font-mono text-white/50 hover:text-white transition-all ml-auto"
            >
              <Terminal className="h-3.5 w-3.5 text-[#c5a059]" />
              Inspect Cypher Query
            </button>
          </div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-[#c5a059]/10 to-transparent pointer-events-none" />
      </div>

      {/* Real Graph Statistics Cards */}
      <div>
        <div className="flex items-center justify-between pb-3">
          <h2 className="text-[11px] font-mono tracking-wider uppercase text-white/40">
            Graph Knowledge Base Totals
          </h2>
          <span className="text-xs text-white/40 font-mono">
            {stats?.totalRelationships || 0} active graph relationships
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          <div className="rounded-xl border border-white/10 bg-[#111111] p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between text-white/50">
              <span className="text-xs font-medium">Students</span>
              <BookOpen className="h-4 w-4 text-[#c5a059]" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold text-white">{stats?.totalStudents || 0}</p>
            <span className="text-[10px] font-mono text-white/40">Profiles indexed</span>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111111] p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between text-white/50">
              <span className="text-xs font-medium">Total Skills</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold text-white">{stats?.totalSkills || 0}</p>
            <span className="text-[10px] font-mono text-white/40">Across 7 domains</span>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111111] p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between text-white/50">
              <span className="text-xs font-medium">Projects</span>
              <FolderGit2 className="h-4 w-4 text-amber-400" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold text-white">{stats?.totalProjects || 0}</p>
            <span className="text-[10px] font-mono text-white/40">Practical codebases</span>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111111] p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between text-white/50">
              <span className="text-xs font-medium">Technologies</span>
              <Layers className="h-4 w-4 text-cyan-400" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold text-white">{stats?.totalTechnologies || 0}</p>
            <span className="text-[10px] font-mono text-white/40">Tech stacks mapped</span>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111111] p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between text-white/50">
              <span className="text-xs font-medium">Job Roles</span>
              <Briefcase className="h-4 w-4 text-purple-400" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold text-white">{stats?.totalJobRoles || 0}</p>
            <span className="text-[10px] font-mono text-white/40">Target careers</span>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111111] p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between text-white/50">
              <span className="text-xs font-medium">Companies</span>
              <Building2 className="h-4 w-4 text-rose-400" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold text-white">{stats?.totalCompanies || 0}</p>
            <span className="text-[10px] font-mono text-white/40">Hiring partners</span>
          </div>
        </div>
      </div>

      {/* 2-Column Section: Career Match Recommendations & Acquired Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recommended Career Matches (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                <Target className="h-5 w-5 text-[#c5a059]" />
                Recommended Career Roles
              </h2>
              <p className="text-xs text-white/50">
                Calculated dynamically from multi-hop traversal: Student → Skill → JobRole
              </p>
            </div>
            <button
              onClick={() => navigate('/career-explorer')}
              className="text-xs font-medium text-[#c5a059] hover:text-[#d4b26f] flex items-center gap-1 transition-colors"
            >
              View all roles <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          <div className="space-y-3">
            {recommendations.slice(0, 4).map((rec) => (
              <div
                key={rec.id}
                className="rounded-xl border border-white/10 bg-[#111111] p-5 hover:border-white/20 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-md">
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif font-bold text-white text-base">{rec.title}</h3>
                    <Badge
                      variant={
                        rec.matchPercentage >= 70
                          ? 'success'
                          : rec.matchPercentage >= 40
                          ? 'warning'
                          : 'default'
                      }
                    >
                      {rec.matchPercentage}% Match
                    </Badge>
                  </div>
                  <p className="text-xs text-white/60 line-clamp-2 leading-relaxed">{rec.description}</p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[11px] text-[#c5a059] font-medium mr-1">
                      ✓ {rec.matchedCount} of {rec.totalRequired} skills matched:
                    </span>
                    {rec.matchedSkillNames.slice(0, 4).map((sk) => (
                      <span key={sk} className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/70">
                        {sk}
                      </span>
                    ))}
                    {rec.matchedSkillNames.length > 4 && (
                      <span className="text-[10px] text-white/40">
                        +{rec.matchedSkillNames.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => navigate(`/skill-gap?roleId=${rec.id}`)}
                    className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-colors flex items-center gap-1.5"
                  >
                    View Skill Gap
                    <ArrowRight className="h-3.5 w-3.5 text-[#c5a059]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Acquired Skills & Projects (1 Col) */}
        <div className="space-y-6">
          {/* Skills Acquired */}
          <div className="rounded-2xl border border-white/10 bg-[#111111] p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-serif text-sm font-bold text-white flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#c5a059]" />
                Acquired Skills ({skills.length})
              </h3>
              <span className="text-[10px] font-mono text-white/40">Verified Profile</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-white/5 border border-white/10 text-white/80"
                  title={`${skill.level} (${skill.years} yr exp)`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c5a059]" />
                  {skill.name}
                  <span className="text-[10px] text-white/40">({skill.level[0]})</span>
                </span>
              ))}
            </div>
          </div>

          {/* Portfolio Projects */}
          <div className="rounded-2xl border border-white/10 bg-[#111111] p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-serif text-sm font-bold text-white flex items-center gap-2">
                <FolderGit2 className="h-4 w-4 text-amber-400" />
                Portfolio Projects ({projects.length})
              </h3>
              <button
                onClick={() => navigate('/projects')}
                className="text-xs text-[#c5a059] hover:underline"
              >
                View all
              </button>
            </div>

            <div className="space-y-3">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  onClick={() => navigate(`/projects/${proj.id}`)}
                  className="p-3 rounded-xl border border-white/10 bg-black/40 hover:border-white/20 cursor-pointer transition-all space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold text-white">{proj.name}</h4>
                    <span className="text-[10px] text-[#c5a059] font-medium">{proj.role}</span>
                  </div>
                  <p className="text-[11px] text-white/50 line-clamp-1">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cypher Drawer Modal */}
      <CypherDrawer
        isOpen={isCypherOpen}
        onClose={() => setIsCypherOpen(false)}
        title="Dashboard Multi-Hop Career Traversal"
        hopsCount={2}
        query={`MATCH (role:JobRole)
OPTIONAL MATCH (requiredSkill:Skill)-[req:REQUIRED_FOR]->(role)
WITH role, collect(requiredSkill) AS allRequiredSkills, count(requiredSkill) AS totalRequired

OPTIONAL MATCH (s:Student {id: $studentId})-[has:HAS_SKILL]->(matchedSkill:Skill)-[:REQUIRED_FOR]->(role)
WITH role, allRequiredSkills, totalRequired, collect(matchedSkill) AS matchedSkills, count(matchedSkill) AS matchedCount

RETURN
    role.id AS id,
    role.title AS title,
    totalRequired,
    matchedCount,
    round((toFloat(matchedCount) / toFloat(totalRequired)) * 100) AS matchPercentage
ORDER BY matchPercentage DESC`}
        params={{ studentId: selectedStudent?.id || 'STU001' }}
        explanation="This 2-hop openCypher traversal scans from the selected Student through their HAS_SKILL relationships to identify all acquired skills, and directly follows REQUIRED_FOR pointers to JobRole nodes to compute transparent career match percentages."
        relationalJoinEquivalent={`SELECT 
  jr.id, 
  jr.title,
  COUNT(DISTINCT rs.skill_id) AS total_required,
  COUNT(DISTINCT ss.skill_id) AS matched_count,
  ROUND((COUNT(DISTINCT ss.skill_id)::float / COUNT(DISTINCT rs.skill_id)::float) * 100) AS match_pct
FROM job_roles jr
JOIN role_skills rs ON rs.role_id = jr.id
LEFT JOIN student_skills ss ON ss.skill_id = rs.skill_id AND ss.student_id = 'STU001'
GROUP BY jr.id, jr.title
ORDER BY match_pct DESC;`}
      />
    </div>
  );
}

