// src/pages/ProjectsPage.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FolderGit2,
  Search,
  ArrowRight,
  Code2,
  Layers,
  Users,
  Share2,
  Terminal,
  ExternalLink,
  Github
} from 'lucide-react';
import { projectApi } from '../services/projectApi';
import { Project } from '../types';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorState } from '../components/common/ErrorState';
import { Badge } from '../components/common/Badge';
import { CypherDrawer } from '../components/common/CypherDrawer';

export function ProjectsPage() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCypherOpen, setIsCypherOpen] = useState(false);

  useEffect(() => {
    async function loadProjects() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await projectApi.getAll();
        setProjects(data);
      } catch (err: any) {
        console.error('Failed to load projects:', err);
        setError(err.message || 'Unable to retrieve project directory.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProjects();
  }, []);

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.technologies.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (isLoading) {
    return <LoadingSpinner message="Fetching graph project nodes and dependencies..." fullHeight />;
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
              <FolderGit2 className="h-3 w-3" />
              Graph Paths: Project → USES → Technology → DEVELOPS → Skill
            </span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-white tracking-tight">
            Projects & Technologies
          </h1>
          <p className="text-xs text-white/50 mt-1">
            Real-world codebases demonstrating applied software competencies in the graph.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCypherOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/70 hover:text-white transition-colors"
          >
            <Terminal className="h-3.5 w-3.5 text-[#c5a059]" />
            Inspect Project Cypher
          </button>
        </div>
      </div>

      {/* Search Filter Bar */}
      <div className="flex items-center gap-3 bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 shadow-sm max-w-md">
        <Search className="h-4 w-4 text-white/40" />
        <input
          type="text"
          placeholder="Search by project name, tech (e.g. Neo4j, Docker)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-transparent text-xs text-white placeholder-white/30 focus:outline-none w-full"
        />
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="rounded-2xl border border-white/10 bg-[#111111] p-6 flex flex-col justify-between hover:border-white/20 transition-all shadow-sm space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-base font-bold text-white">{project.name}</h3>
                <Badge
                  variant={
                    project.difficulty === 'Advanced'
                      ? 'rose'
                      : project.difficulty === 'Intermediate'
                      ? 'gold'
                      : 'info'
                  }
                  size="sm"
                >
                  {project.difficulty}
                </Badge>
              </div>

              <p className="text-xs text-white/60 leading-relaxed line-clamp-3">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="space-y-1.5 pt-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block flex items-center gap-1">
                  <Code2 className="h-3 w-3 text-cyan-400" />
                  Technologies:
                </span>
                <div className="flex flex-wrap gap-1">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-cyan-300 font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Skills Developed */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block flex items-center gap-1">
                  <Layers className="h-3 w-3 text-emerald-400" />
                  Skills Developed:
                </span>
                <div className="flex flex-wrap gap-1">
                  {project.skillsDeveloped.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/20 text-[10px] text-emerald-300 font-mono"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <button
                onClick={() => navigate(`/graph?type=Project&id=${project.id}`)}
                className="flex items-center gap-1 text-xs text-white/50 hover:text-white transition-colors"
              >
                <Share2 className="h-3.5 w-3.5 text-[#c5a059]" />
                View Graph
              </button>

              <button
                onClick={() => navigate(`/projects/${project.id}`)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#c5a059]/10 hover:bg-[#c5a059]/20 border border-[#c5a059]/30 text-xs font-semibold text-[#c5a059] transition-colors"
              >
                Project Details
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
        title="Project Multi-Hop Traversal"
        hopsCount={3}
        query={`MATCH (p:Project)
OPTIONAL MATCH (p)-[:USES]->(t:Technology)
OPTIONAL MATCH (p)-[:DEVELOPS]->(s:Skill)
OPTIONAL MATCH (stu:Student)-[w:WORKED_ON]->(p)

RETURN
    p.id AS id,
    p.name AS name,
    p.description AS description,
    p.difficulty AS difficulty,
    collect(DISTINCT t.name) AS technologies,
    collect(DISTINCT s.name) AS skillsDeveloped,
    collect(DISTINCT {
      studentId: stu.id,
      name: stu.name,
      role: w.role
    }) AS contributors
ORDER BY p.name ASC`}
        params={{}}
        explanation="This 3-hop query connects Projects to their required Technologies (USES), developed competencies (DEVELOPS), and contributing student researchers (WORKED_ON)."
      />
    </div>
  );
}

