// src/pages/AboutPage.tsx
import React from 'react';
import {
  Network,
  Database,
  Layers,
  Zap,
  ShieldCheck,
  Code2,
  Server,
  ArrowRight,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { Badge } from '../components/common/Badge';

export function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-300 py-4">
      {/* Header */}
      <div className="text-center space-y-3">
        <Badge variant="gold" size="md">
          Technical Architecture & Graph Data Model
        </Badge>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Career Intelligence Knowledge Graph
        </h1>
        <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          How SkillGraph bridges students, technical competencies, portfolio projects, career roles, and hiring companies using CognoDB and openCypher.
        </p>
      </div>

      {/* System Architecture Overview */}
      <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 sm:p-8 space-y-6 shadow-xl">
        <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
          <Server className="h-5 w-5 text-[#c5a059]" />
          Full-Stack Graph Architecture
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
          SkillGraph is engineered with a strict 3-tier architecture that isolates database credentials on the backend while providing real-time multi-hop graph intelligence to the React client:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <span className="font-serif font-bold text-[#c5a059] block text-sm">1. Frontend Client</span>
            <p className="text-white/60 leading-relaxed">
              Vite + React 18, Tailwind CSS, Lucide icons, and an interactive HTML5 Canvas force-directed graph engine with physics simulations.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <span className="font-serif font-bold text-[#c5a059] block text-sm">2. Express Graph API</span>
            <p className="text-white/60 leading-relaxed">
              Modular service-controller layer executing parameterized openCypher queries over the Bolt 5.x protocol with CognoDB as the sole source of truth.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <span className="font-serif font-bold text-[#c5a059] block text-sm">3. CognoDB Engine</span>
            <p className="text-white/60 leading-relaxed">
              Cloud-native graph database holding indexed entities, typed directional relationships, and constraints enforcing unique entity IDs.
            </p>
          </div>
        </div>
      </div>

      {/* Graph Schema & Data Model */}
      <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 sm:p-8 space-y-6 shadow-xl">
        <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
          <Layers className="h-5 w-5 text-emerald-400" />
          Ontology: 6 Node Labels & 7 Relationship Types
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#c5a059]" />
              <h3 className="font-serif font-bold text-white text-sm">(:Student)</h3>
            </div>
            <p className="text-xs text-white/50 leading-relaxed">
              Represents a learner. Properties: <code className="text-[#c5a059] font-mono">id, name, university, branch, year, bio</code>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <h3 className="font-serif font-bold text-white text-sm">(:Skill)</h3>
            </div>
            <p className="text-xs text-white/50 leading-relaxed">
              Technical competency. Properties: <code className="text-emerald-300 font-mono">id, name, category, description</code>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              <h3 className="font-serif font-bold text-white text-sm">(:Project)</h3>
            </div>
            <p className="text-xs text-white/50 leading-relaxed">
              Real-world portfolio codebase. Properties: <code className="text-amber-300 font-mono">id, name, description, difficulty</code>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-500" />
              <h3 className="font-serif font-bold text-white text-sm">(:Technology)</h3>
            </div>
            <p className="text-xs text-white/50 leading-relaxed">
              Libraries and tools. Properties: <code className="text-cyan-300 font-mono">id, name, category, description</code>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-purple-500" />
              <h3 className="font-serif font-bold text-white text-sm">(:JobRole)</h3>
            </div>
            <p className="text-xs text-white/50 leading-relaxed">
              Target career track. Properties: <code className="text-purple-300 font-mono">id, title, level, averageSalary, openPositions</code>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <h3 className="font-serif font-bold text-white text-sm">(:Company)</h3>
            </div>
            <p className="text-xs text-white/50 leading-relaxed">
              Hiring employer. Properties: <code className="text-rose-300 font-mono">id, name, industry, location, size, hiringStatus</code>.
            </p>
          </div>
        </div>

        {/* Relationships Table */}
        <div className="pt-2">
          <h3 className="font-serif text-sm font-bold text-white mb-3">Relationship Semantics & Edge Properties:</h3>
          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-left text-xs text-white/80">
              <thead className="bg-black/60 text-white/50 font-mono border-b border-white/10">
                <tr>
                  <th className="p-3">Relationship</th>
                  <th className="p-3">Source → Target</th>
                  <th className="p-3">Edge Properties</th>
                  <th className="p-3">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-black/20">
                <tr>
                  <td className="p-3 font-mono text-emerald-400">[:HAS_SKILL]</td>
                  <td className="p-3">(Student) → (Skill)</td>
                  <td className="p-3 font-mono text-white/40">level, years, verified</td>
                  <td className="p-3">Models student competency & proficiency</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-amber-400">[:WORKED_ON]</td>
                  <td className="p-3">(Student) → (Project)</td>
                  <td className="p-3 font-mono text-white/40">role, contribution</td>
                  <td className="p-3">Models portfolio creation & team role</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-cyan-400">[:USES]</td>
                  <td className="p-3">(Project) → (Technology)</td>
                  <td className="p-3 font-mono text-white/40">importance</td>
                  <td className="p-3">Maps tech stack usage in projects</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-emerald-400">[:DEVELOPS]</td>
                  <td className="p-3">(Project) → (Skill)</td>
                  <td className="p-3 font-mono text-white/40">none</td>
                  <td className="p-3">Maps skills acquired by building project</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-purple-400">[:REQUIRED_FOR]</td>
                  <td className="p-3">(Skill) → (JobRole)</td>
                  <td className="p-3 font-mono text-white/40">importance, minimumLevel</td>
                  <td className="p-3">Defines job qualification prerequisites</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-rose-400">[:HIRES_FOR]</td>
                  <td className="p-3">(JobRole) → (Company)</td>
                  <td className="p-3 font-mono text-white/40">demand, openPositions</td>
                  <td className="p-3">Maps active hiring demand by company</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#c5a059]">[:RELATED_TO]</td>
                  <td className="p-3">(Skill) ↔ (Skill)</td>
                  <td className="p-3 font-mono text-white/40">strength, type</td>
                  <td className="p-3">Enables skill bridge recommendations</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Relational vs Graph Comparative Table */}
      <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 sm:p-8 space-y-6 shadow-xl">
        <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
          <Zap className="h-5 w-5 text-[#c5a059]" />
          Why Graph Databases (CognoDB) Outperform Relational (SQL)
        </h2>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs text-white/80">
            <thead className="bg-black/60 text-white/50 font-mono border-b border-white/10">
              <tr>
                <th className="p-3">Dimension</th>
                <th className="p-3">Relational (SQL)</th>
                <th className="p-3 text-[#c5a059]">Graph Database (CognoDB / Cypher)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 bg-black/20">
              <tr>
                <td className="p-3 font-semibold text-white">Multi-Hop Traversal</td>
                <td className="p-3 text-white/50">Requires 4–6 expensive table JOINs with temporary index lookups.</td>
                <td className="p-3 text-emerald-300 font-medium">Direct pointer traversal with zero index lookups at hop time.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Skill Gap Calculations</td>
                <td className="p-3 text-white/50">Complex subqueries, GROUP BY aggregations, and Cartesian joins.</td>
                <td className="p-3 text-emerald-300 font-medium">Intuitive pattern matching: (student)-[:HAS_SKILL]-&gt;(skill)-[:REQUIRED_FOR]-&gt;(role).</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Schema Flexibility</td>
                <td className="p-3 text-white/50">Rigid migrations required whenever relationship attributes change.</td>
                <td className="p-3 text-emerald-300 font-medium">Property graph allows ad-hoc edge properties and dynamic label typing.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Graph Visualization</td>
                <td className="p-3 text-white/50">Requires multiple queries followed by complex manual client-side stitching.</td>
                <td className="p-3 text-emerald-300 font-medium">Returns interconnected subgraphs directly in a single query result.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

