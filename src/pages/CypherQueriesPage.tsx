// src/pages/CypherQueriesPage.tsx
import React, { useState } from 'react';
import {
  Terminal,
  Copy,
  Check,
  Code2,
  Zap,
  Database,
  ArrowRight,
  Sparkles,
  Layers,
  Share2
} from 'lucide-react';
import { Badge } from '../components/common/Badge';

interface QueryItem {
  id: string;
  title: string;
  category: string;
  hops: number;
  description: string;
  cypher: string;
  params: Record<string, any>;
  explanation: string;
  relationalSql: string;
}

export function CypherQueriesPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const queries: QueryItem[] = [
    {
      id: 'career-match',
      title: 'Career Recommendations & Dynamic Match Percentage',
      category: 'Career Intelligence',
      hops: 2,
      description:
        'Calculates real-time career fit by comparing the skills required for each JobRole against the skills possessed by the student.',
      cypher: `MATCH (role:JobRole)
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
ORDER BY matchPercentage DESC`,
      params: { studentId: 'STU001' },
      explanation:
        'Traverses 2 hops from Student -> HAS_SKILL -> REQUIRED_FOR -> JobRole and collects matching and missing nodes in a single declarative query pass.',
      relationalSql: `SELECT 
  jr.id, jr.title,
  COUNT(DISTINCT rs.skill_id) AS total_required,
  COUNT(DISTINCT ss.skill_id) AS matched_count,
  ROUND((COUNT(DISTINCT ss.skill_id)::float / COUNT(DISTINCT rs.skill_id)::float) * 100) AS match_pct
FROM job_roles jr
JOIN role_skills rs ON rs.role_id = jr.id
LEFT JOIN student_skills ss ON ss.skill_id = rs.skill_id AND ss.student_id = 'STU001'
GROUP BY jr.id, jr.title
ORDER BY match_pct DESC;`
    },
    {
      id: 'skill-gap',
      title: 'Deep Skill Gap Analysis & Proficiency Breakdown',
      category: 'Skill Analysis',
      hops: 2,
      description:
        'Compares a target Job Role against a student profile, classifying required skills into acquired vs missing, with importance tags and related bridge skills.',
      cypher: `MATCH (role:JobRole {id: $roleId})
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
    skill.name ASC`,
      params: { roleId: 'ROLE001', studentId: 'STU001' },
      explanation:
        'Uses pattern matching with OPTIONAL MATCH to identify missing prerequisites while traversing RELATED_TO edges to propose skill bridges.',
      relationalSql: `SELECT 
  s.id, s.name, rs.importance, rs.minimum_level,
  (ss.student_id IS NOT NULL) AS has_skill, ss.level AS current_level
FROM role_skills rs
JOIN skills s ON s.id = rs.skill_id
LEFT JOIN student_skills ss ON ss.skill_id = s.id AND ss.student_id = 'STU001'
WHERE rs.role_id = 'ROLE001'
ORDER BY rs.importance;`
    },
    {
      id: 'company-multihop',
      title: '4-Hop Company Traversal (Student → Skill → JobRole → Company)',
      category: 'Multi-Hop Traversal',
      hops: 4,
      description:
        'Finds companies actively hiring for job roles that match the student’s verified skills, ranked by aggregated skill affinity score.',
      cypher: `MATCH (s:Student {id: $studentId})-[has:HAS_SKILL]->(skill:Skill)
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
ORDER BY totalSkillPoints DESC`,
      params: { studentId: 'STU001' },
      explanation:
        'Traverses 4 distinct entity types (Student, Skill, JobRole, Company) in a single linear expression without expensive Cartesian joins.',
      relationalSql: `SELECT 
  c.id, c.name, c.industry,
  COUNT(DISTINCT s_sk.skill_id) AS total_skill_points
FROM students stu
JOIN student_skills s_sk ON s_sk.student_id = stu.id
JOIN role_skills r_sk ON r_sk.skill_id = s_sk.skill_id
JOIN job_roles jr ON jr.id = r_sk.role_id
JOIN company_roles cr ON cr.role_id = jr.id
JOIN companies c ON c.id = cr.company_id
WHERE stu.id = 'STU001'
GROUP BY c.id, c.name, c.industry
ORDER BY total_skill_points DESC;`
    },
    {
      id: 'project-deep',
      title: 'Project Portfolio & Skill Extraction Traversal',
      category: 'Projects',
      hops: 3,
      description:
        'Extracts the technologies used in a project, the competencies developed, and student contributor roles.',
      cypher: `MATCH (p:Project {id: $id})
OPTIONAL MATCH (p)-[u:USES]->(t:Technology)
OPTIONAL MATCH (p)-[:DEVELOPS]->(s:Skill)
OPTIONAL MATCH (stu:Student)-[w:WORKED_ON]->(p)

RETURN
    p.id AS id,
    p.name AS name,
    p.description AS description,
    p.difficulty AS difficulty,
    collect(DISTINCT {
      id: t.id,
      name: t.name,
      category: t.category,
      importance: u.importance
    }) AS techStack,
    collect(DISTINCT s.name) AS allSkillsDeveloped,
    collect(DISTINCT {
      studentId: stu.id,
      name: stu.name,
      university: stu.university,
      role: w.role,
      contribution: w.contribution
    }) AS studentContributors`,
      params: { id: 'PROJ001' },
      explanation:
        'Simultaneously traverses outgoing USES and DEVELOPS edges and incoming WORKED_ON edges from project nodes.',
      relationalSql: `SELECT p.*, t.name AS tech_name, s.name AS skill_name
FROM projects p
LEFT JOIN project_technologies pt ON pt.project_id = p.id
LEFT JOIN technologies t ON t.id = pt.tech_id
LEFT JOIN project_skills ps ON ps.project_id = p.id
LEFT JOIN skills s ON s.id = ps.skill_id
WHERE p.id = 'PROJ001';`
    },
    {
      id: 'subgraph-neighborhood',
      title: 'Student Neighborhood Subgraph Extraction',
      category: 'Graph Topology',
      hops: 3,
      description:
        'Extracts the entire multi-hop neighborhood around a student for force-directed canvas visualization.',
      cypher: `MATCH (s:Student {id: $studentId})
OPTIONAL MATCH (s)-[r1:HAS_SKILL]->(skill:Skill)
OPTIONAL MATCH (s)-[r2:WORKED_ON]->(proj:Project)
OPTIONAL MATCH (skill)-[r3:REQUIRED_FOR]->(role:JobRole)
OPTIONAL MATCH (role)-[r4:HIRES_FOR]->(comp:Company)

WITH s, collect(DISTINCT skill) + collect(DISTINCT proj) + collect(DISTINCT role) + collect(DISTINCT comp) + [s] AS allNodes,
     collect(DISTINCT r1) + collect(DISTINCT r2) + collect(DISTINCT r3) + collect(DISTINCT r4) AS allRels

RETURN allNodes, allRels`,
      params: { studentId: 'STU001' },
      explanation:
        'Collects distinct graph nodes and relationships across 4 types into a unified payload ready for Canvas rendering.',
      relationalSql: `-- Relational databases cannot naturally return subgraphs; 
-- they require 5 separate table queries followed by client-side joining logic.`
    }
  ];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const categories = ['All', 'Career Intelligence', 'Skill Analysis', 'Multi-Hop Traversal', 'Projects', 'Graph Topology'];

  const filteredQueries =
    selectedCategory === 'All'
      ? queries
      : queries.filter((q) => q.category === selectedCategory);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#c5a059]/10 text-[#c5a059] border border-[#c5a059]/20 inline-flex items-center gap-1.5">
              <Terminal className="h-3 w-3" />
              openCypher Query Execution Engine
            </span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-white tracking-tight">
            openCypher Query Laboratory
          </h1>
          <p className="text-xs text-white/50 mt-1">
            Production-grade parameterized Cypher queries powering SkillGraph with relational SQL comparisons.
          </p>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs transition-all ${
              selectedCategory === cat
                ? 'bg-[#c5a059] text-black font-semibold shadow-sm'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Queries List */}
      <div className="space-y-8">
        {filteredQueries.map((query) => (
          <div
            key={query.id}
            className="rounded-2xl border border-white/10 bg-[#111111] p-6 space-y-5 shadow-sm"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="gold" size="sm">
                    {query.category}
                  </Badge>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/70 font-mono">
                    {query.hops}-Hop Traversal
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-white">{query.title}</h3>
                <p className="text-xs text-white/60 mt-1">{query.description}</p>
              </div>

              <button
                onClick={() => handleCopy(query.id, query.cypher)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-white transition-colors shrink-0"
              >
                {copiedId === query.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#c5a059]" />
                    Copy Cypher
                  </>
                )}
              </button>
            </div>

            {/* Cypher Code Box */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block flex items-center gap-1">
                <Code2 className="h-3 w-3 text-emerald-400" />
                PARAMETERIZED openCYPHER
              </span>
              <div className="rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-xs text-emerald-400/90 leading-relaxed overflow-x-auto selection:bg-[#c5a059]/30">
                <pre>{query.cypher.trim()}</pre>
              </div>
            </div>

            {/* Traversal Rationale & Parameters */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
              <div className="rounded-xl border border-[#c5a059]/20 bg-[#14120e] p-4 space-y-1.5 text-white/80">
                <span className="font-medium text-[#c5a059] flex items-center gap-1 text-[11px]">
                  <Zap className="h-3.5 w-3.5" />
                  Graph Execution Rationale
                </span>
                <p className="leading-relaxed text-xs text-white/60">{query.explanation}</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/40 p-4 space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/40 block">BOUND PARAMETERS</span>
                <pre className="font-mono text-[11px] text-[#c5a059]">
                  {JSON.stringify(query.params, null, 2)}
                </pre>
              </div>
            </div>

            {/* Relational SQL Comparison Box */}
            <div className="space-y-1.5 pt-2 border-t border-white/10">
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block flex items-center gap-1">
                <Database className="h-3 w-3 text-amber-400" />
                RELATIONAL SQL EQUIVALENT (Showing Multi-Table JOIN Complexity)
              </span>
              <div className="rounded-xl border border-white/10 bg-black/60 p-3 font-mono text-xs text-amber-300/80 leading-relaxed overflow-x-auto">
                <pre>{query.relationalSql.trim()}</pre>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

