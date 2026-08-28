// src/pages/ProjectDetailPage.tsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FolderGit2,
  ArrowLeft,
  Share2,
  Code2,
  Layers,
  Users,
  Terminal,
  ExternalLink,
  Github,
  CheckCircle2
} from 'lucide-react';
import { projectApi } from '../services/projectApi';
import { ProjectDetail } from '../types';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorState } from '../components/common/ErrorState';
import { Badge } from '../components/common/Badge';
import { CypherDrawer } from '../components/common/CypherDrawer';

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCypherOpen, setIsCypherOpen] = useState(false);

  useEffect(() => {
    async function loadProject() {
      if (!id) return;
      try {
        setIsLoading(true);
        setError(null);
        const data = await projectApi.getById(id);
        setProject(data);
      } catch (err: any) {
        console.error('Failed to load project details:', err);
        setError(err.message || 'Project not found in graph database.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProject();
  }, [id]);

  if (isLoading) {
    return <LoadingSpinner message="Expanding project node neighborhood..." fullHeight />;
  }

  if (error || !project) {
    return (
      <ErrorState
        title="Project Not Found"
        message={error || 'The requested project could not be found in the career graph.'}
        onRetry={() => navigate('/projects')}
      />
    );
  }

  // Defensive defaults: a partially-populated graph node must never crash the
  // page. Missing optional arrays render as empty lists, not runtime errors.
  // (Backend errors are still surfaced through the ErrorState branch above.)
  const techStack = project.techStack ?? [];
  const allSkillsDeveloped = project.allSkillsDeveloped ?? [];
  const studentContributors = project.studentContributors ?? [];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Back Button */}
      <button
        onClick={() => navigate('/projects')}
        className="inline-flex items-center gap-2 text-xs font-medium text-white/50 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Projects Directory
      </button>

      {/* Project Banner */}
      <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 sm:p-8 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge
                variant={
                  project.difficulty === 'Advanced'
                    ? 'rose'
                    : project.difficulty === 'Intermediate'
                    ? 'gold'
                    : 'info'
                }
              >
                {project.difficulty} Level
              </Badge>
              <span className="text-[10px] font-mono text-white/40">ID: {project.id}</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">{project.name}</h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(`/graph?type=Project&id=${project.id}`)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#c5a059] hover:bg-[#d4b26f] text-xs font-semibold text-black shadow-sm transition-colors"
            >
              <Share2 className="h-3.5 w-3.5" />
              Visualize in Graph
            </button>
            <button
              onClick={() => setIsCypherOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/70 hover:text-white transition-colors"
            >
              <Terminal className="h-3.5 w-3.5 text-[#c5a059]" />
              Cypher
            </button>
          </div>
        </div>

        <p className="text-xs text-white/70 leading-relaxed max-w-4xl">{project.description}</p>
      </div>

      {/* 3-Column Breakdown: Tech Stack, Skills Developed, Contributors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Technologies Used */}
        <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 space-y-4">
          <h3 className="font-serif text-base font-bold text-white flex items-center gap-2 border-b border-white/10 pb-3">
            <Code2 className="h-4 w-4 text-cyan-400" />
            Technologies Used ({techStack.length})
          </h3>
          <div className="space-y-3">
            {techStack.length === 0 && (
              <p className="text-xs text-white/40 italic">
                No (Project)-[:USES]{'->'}(Technology) relationships found for this node.
              </p>
            )}
            {techStack.map((tech) => (
              <div key={tech.id} className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{tech.name}</span>
                  <Badge variant="cyan" size="sm">{tech.importance}</Badge>
                </div>
                <span className="text-[10px] font-mono text-white/40 block">{tech.category}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Developed */}
        <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 space-y-4">
          <h3 className="font-serif text-base font-bold text-white flex items-center gap-2 border-b border-white/10 pb-3">
            <Layers className="h-4 w-4 text-emerald-400" />
            Competencies Developed ({allSkillsDeveloped.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {allSkillsDeveloped.length === 0 && (
              <p className="text-xs text-white/40 italic">
                No skill nodes reachable via USES &rarr; DEVELOPS traversal.
              </p>
            )}
            {allSkillsDeveloped.map((sk) => (
              <span
                key={sk}
                className="px-3 py-1.5 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-xs text-emerald-300 font-medium flex items-center gap-1.5 font-mono"
              >
                <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                {sk}
              </span>
            ))}
          </div>
        </div>

        {/* Contributors */}
        <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 space-y-4">
          <h3 className="font-serif text-base font-bold text-white flex items-center gap-2 border-b border-white/10 pb-3">
            <Users className="h-4 w-4 text-[#c5a059]" />
            Student Contributors ({studentContributors.length})
          </h3>
          <div className="space-y-3">
            {studentContributors.length === 0 && (
              <p className="text-xs text-white/40 italic">
                No (Student)-[:WORKED_ON]{'->'}(Project) relationships found yet.
              </p>
            )}
            {studentContributors.map((c) => (
              <div
                key={c.studentId}
                className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{c.name}</span>
                  <span className="text-[10px] font-mono text-[#c5a059] font-medium">{c.role}</span>
                </div>
                <p className="text-[11px] text-white/50">{c.university}</p>
                <p className="text-[11px] text-white/60 italic pt-1">&ldquo;{c.contribution}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cypher Drawer */}
      <CypherDrawer
        isOpen={isCypherOpen}
        onClose={() => setIsCypherOpen(false)}
        title="Project Deep Traversal Query"
        hopsCount={3}
        query={`MATCH (p:Project {id: $id})

// Stage 1: distinct skills across (Project)-[:USES]->(Technology)-[:DEVELOPS]->(Skill)
OPTIONAL MATCH (p)-[:USES]->(t:Technology)
OPTIONAL MATCH (t)-[:DEVELOPS]->(sk:Skill)
WITH p, collect(DISTINCT sk.name) AS allSkillsDeveloped

// Stage 2: per-technology detail with its own developed skills
OPTIONAL MATCH (p)-[u:USES]->(t2:Technology)
OPTIONAL MATCH (t2)-[:DEVELOPS]->(sk2:Skill)
WITH p, allSkillsDeveloped, t2, u, collect(DISTINCT sk2.name) AS techSkills
WITH p, allSkillsDeveloped,
     [x IN collect(DISTINCT {
       id: t2.id, name: t2.name, category: t2.category,
       importance: u.importance, skills: techSkills
     }) WHERE x.id IS NOT NULL] AS techStack

// Stage 3: student contributors (Student)-[:WORKED_ON]->(Project)
OPTIONAL MATCH (stu:Student)-[w:WORKED_ON]->(p)
WITH p, allSkillsDeveloped, techStack,
     [c IN collect(DISTINCT {
       studentId: stu.id, name: stu.name, university: stu.university,
       role: w.role, contribution: w.contribution
     }) WHERE c.studentId IS NOT NULL] AS studentContributors

RETURN
    p.id AS id,
    p.name AS name,
    p.description AS description,
    p.difficulty AS difficulty,
    p.liveUrl AS liveUrl,
    p.githubUrl AS githubUrl,
    techStack,
    allSkillsDeveloped,
    studentContributors`}
        params={{ id }}
        explanation="This openCypher query inspects the specific project node and follows USES, DEVELOPS, and WORKED_ON incoming/outgoing relationships simultaneously."
      />
    </div>
  );
}

