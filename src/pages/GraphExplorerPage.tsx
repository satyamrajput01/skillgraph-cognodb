// src/pages/GraphExplorerPage.tsx
import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Share2,
  Filter,
  Terminal,
  RotateCcw,
  Sparkles,
  Layers,
  Search,
  BookOpen
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import { graphApi } from '../services/graphApi';
import { GraphData, GraphNode } from '../types';
import { GraphCanvas } from '../components/graph/GraphCanvas';
import { NodeDetailPanel } from '../components/graph/NodeDetailPanel';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorState } from '../components/common/ErrorState';
import { CypherDrawer } from '../components/common/CypherDrawer';

export function GraphExplorerPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { selectedStudent } = useStudent();

  const [scope, setScope] = useState<'student' | 'global'>('student');
  const [graphData, setGraphData] = useState<GraphData>({ nodes: [], links: [] });
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCypherOpen, setIsCypherOpen] = useState(false);

  // Check URL params for specific focus
  const paramType = searchParams.get('type');
  const paramId = searchParams.get('id');

  useEffect(() => {
    async function loadGraph() {
      try {
        setIsLoading(true);
        setError(null);
        let data: GraphData;

        if (paramType && paramId) {
          if (paramType === 'JobRole') data = await graphApi.getRoleGraph(paramId);
          else if (paramType === 'Skill') data = await graphApi.getSkillGraph(paramId);
          else if (paramType === 'Project') data = await graphApi.getProjectGraph(paramId);
          else if (paramType === 'Company') data = await graphApi.getCompanyGraph(paramId);
          else if (paramType === 'Student') data = await graphApi.getStudentGraph(paramId);
          else data = await graphApi.getGlobalGraph();
        } else if (scope === 'global') {
          data = await graphApi.getGlobalGraph();
        } else if (selectedStudent) {
          data = await graphApi.getStudentGraph(selectedStudent.id);
        } else {
          data = await graphApi.getGlobalGraph();
        }

        setGraphData(data);

        // Auto-select focused node if found
        if (paramId) {
          const matched = data.nodes.find((n) => n.id === paramId);
          if (matched) setSelectedNode(matched);
        }
      } catch (err: any) {
        console.error('Failed to load graph data:', err);
        setError(err.message || 'Unable to retrieve knowledge graph nodes and edges.');
      } finally {
        setIsLoading(false);
      }
    }

    loadGraph();
  }, [scope, selectedStudent, paramType, paramId]);

  const handleNodeClick = (node: GraphNode) => {
    setSelectedNode(node);
  };

  const handleScopeChange = (newScope: 'student' | 'global') => {
    setScope(newScope);
    setSearchParams({});
    setSelectedNode(null);
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#c5a059]/10 text-[#c5a059] border border-[#c5a059]/20 inline-flex items-center gap-1.5">
              <Share2 className="h-3 w-3" />
              Interactive Force-Directed openCypher Visualizer
            </span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-white tracking-tight">Graph Explorer</h1>
          <p className="text-xs text-white/50 mt-0.5">
            Click, drag, zoom, and inspect interconnected nodes across 6 relationship types.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Scope Selector */}
          <div className="flex items-center rounded-xl bg-white/5 border border-white/10 p-1">
            <button
              onClick={() => handleScopeChange('student')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                scope === 'student' && !paramId
                  ? 'bg-[#c5a059] text-black font-semibold shadow-sm'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Student Proximity
            </button>
            <button
              onClick={() => handleScopeChange('global')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                scope === 'global' && !paramId
                  ? 'bg-[#c5a059] text-black font-semibold shadow-sm'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Full Knowledge Graph
            </button>
          </div>

          <button
            onClick={() => setIsCypherOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/70 hover:text-white transition-colors"
          >
            <Terminal className="h-3.5 w-3.5 text-[#c5a059]" />
            Inspect Graph Cypher
          </button>
        </div>
      </div>

      {/* Graph Area & Inspector Sidebar */}
      {isLoading ? (
        <LoadingSpinner message="Generating force-directed layout simulation..." fullHeight />
      ) : error ? (
        <ErrorState message={error} onRetry={() => window.location.reload()} />
      ) : (
        <div className="relative rounded-2xl border border-white/10 bg-[#080808] flex overflow-hidden shadow-2xl h-[calc(100vh-16rem)] min-h-[550px]">
          {/* Main Visualizer Canvas */}
          <div className="flex-1 h-full relative">
            <GraphCanvas
              data={graphData}
              onNodeClick={handleNodeClick}
              selectedNodeId={selectedNode?.id}
              height="100%"
            />
          </div>

          {/* Node Inspector Side Panel */}
          {selectedNode && (
            <NodeDetailPanel
              node={selectedNode}
              onClose={() => setSelectedNode(null)}
              onNavigateToEntity={(type, id) => {
                if (type === 'JobRole') navigate(`/skill-gap?roleId=${id}`);
                else if (type === 'Project') navigate(`/projects/${id}`);
                else if (type === 'Company') navigate('/companies');
                else if (type === 'Student') navigate('/');
              }}
            />
          )}
        </div>
      )}

      {/* Cypher Drawer */}
      <CypherDrawer
        isOpen={isCypherOpen}
        onClose={() => setIsCypherOpen(false)}
        title="Graph Subgraph Neighborhood Traversal"
        hopsCount={scope === 'global' ? 3 : 2}
        query={
          scope === 'global'
            ? `MATCH (n)
OPTIONAL MATCH (n)-[r]->(m)
RETURN 
    collect(DISTINCT {
      id: n.id,
      label: coalesce(n.name, n.title, n.id),
      type: labels(n)[0],
      properties: properties(n)
    }) AS nodes,
    collect(DISTINCT {
      source: startNode(r).id,
      target: endNode(r).id,
      type: type(r),
      properties: properties(r)
    }) AS links;`
            : `MATCH (s:Student {id: $studentId})
OPTIONAL MATCH (s)-[r1:HAS_SKILL]->(skill:Skill)
OPTIONAL MATCH (s)-[r2:WORKED_ON]->(proj:Project)
OPTIONAL MATCH (skill)-[r3:REQUIRED_FOR]->(role:JobRole)
OPTIONAL MATCH (role)-[r4:HIRES_FOR]->(comp:Company)

WITH s, collect(DISTINCT skill) + collect(DISTINCT proj) + collect(DISTINCT role) + collect(DISTINCT comp) + [s] AS allNodes,
     collect(DISTINCT r1) + collect(DISTINCT r2) + collect(DISTINCT r3) + collect(DISTINCT r4) AS allRels

RETURN allNodes, allRels;`
        }
        params={{ studentId: selectedStudent?.id || 'STU001' }}
        explanation="This query extracts the entire connected multi-entity subgraph for visual force-directed rendering, pulling typed nodes and directional relationships into a unified payload."
      />
    </div>
  );
}
