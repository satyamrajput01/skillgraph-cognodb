// src/components/graph/GraphCanvas.tsx
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { ZoomIn, ZoomOut, Maximize2, RotateCcw, Download, Filter, Search } from 'lucide-react';
import { GraphData, GraphNode, GraphLink } from '../../types';

interface GraphCanvasProps {
  data: GraphData;
  onNodeClick?: (node: GraphNode) => void;
  selectedNodeId?: string | null;
  height?: number | string;
}

const TYPE_COLORS: Record<string, { bg: string; stroke: string; label: string }> = {
  Student: { bg: '#c5a059', stroke: '#d4b26f', label: 'Student' },
  Skill: { bg: '#10b981', stroke: '#34d399', label: 'Skill' },
  JobRole: { bg: '#a855f7', stroke: '#c084fc', label: 'Job Role' },
  Company: { bg: '#f43f5e', stroke: '#fb7185', label: 'Company' },
  Project: { bg: '#eab308', stroke: '#facc15', label: 'Project' },
  Technology: { bg: '#06b6d4', stroke: '#22d3ee', label: 'Technology' }
};

interface SimNode extends GraphNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

interface SimLink {
  sourceNode: SimNode;
  targetNode: SimNode;
  type: string;
  properties?: Record<string, any>;
}

export function GraphCanvas({
  data,
  onNodeClick,
  selectedNodeId,
  height = '600px'
}: GraphCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Viewport Transform
  const [transform, setTransform] = useState({ x: 0, y: 0, k: 1 });
  const [hoveredNode, setHoveredNode] = useState<SimNode | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<Record<string, boolean>>({
    Student: true,
    Skill: true,
    JobRole: true,
    Company: true,
    Project: true,
    Technology: true
  });
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  // Simulation Refs
  const simNodesRef = useRef<SimNode[]>([]);
  const simLinksRef = useRef<SimLink[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const draggedNodeRef = useRef<SimNode | null>(null);
  const isPanningRef = useRef(false);
  const panStartRef = useRef({ x: 0, y: 0 });

  // Initialize Simulation on Data Change
  useEffect(() => {
    if (!data || !data.nodes) return;

    const width = containerRef.current?.clientWidth || 800;
    const heightNum = 600;

    // Filter nodes by active types
    const filteredNodes = data.nodes.filter((n) => activeFilters[n.type] !== false);
    const nodeMap = new Map<string, SimNode>();

    const nodes: SimNode[] = filteredNodes.map((n, i) => {
      // Calculate spread angle
      const angle = (i / filteredNodes.length) * 2 * Math.PI;
      const dist = 140 + Math.random() * 120;
      const simNode: SimNode = {
        ...n,
        x: width / 2 + Math.cos(angle) * dist + (Math.random() - 0.5) * 50,
        y: heightNum / 2 + Math.sin(angle) * dist + (Math.random() - 0.5) * 50,
        vx: 0,
        vy: 0,
        radius: n.type === 'Student' || n.type === 'JobRole' ? 22 : 16
      };
      nodeMap.set(n.id, simNode);
      return simNode;
    });

    const links: SimLink[] = [];
    (data.links || []).forEach((link) => {
      const sId = typeof link.source === 'object' ? link.source.id : link.source;
      const tId = typeof link.target === 'object' ? link.target.id : link.target;
      const sNode = nodeMap.get(sId);
      const tNode = nodeMap.get(tId);
      if (sNode && tNode) {
        links.push({
          sourceNode: sNode,
          targetNode: tNode,
          type: link.type,
          properties: link.properties
        });
      }
    });

    simNodesRef.current = nodes;
    simLinksRef.current = links;

    // Center view
    setTransform({ x: 0, y: 0, k: 1 });
  }, [data, activeFilters]);

  // Main Render & Physics Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let iteration = 0;

    const tick = () => {
      iteration++;
      const nodes = simNodesRef.current;
      const links = simLinksRef.current;

      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2;

      // 1. Force Simulation (Cool down over time)
      if (iteration < 400 || isDraggingRef.current) {
        // Node repulsion
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const n1 = nodes[i];
            const n2 = nodes[j];
            const dx = n2.x - n1.x;
            const dy = n2.y - n1.y;
            const distSq = dx * dx + dy * dy || 1;
            const dist = Math.sqrt(distSq);
            if (dist < 320) {
              const force = (320 - dist) / dist * 0.4;
              n1.vx -= (dx / dist) * force;
              n1.vy -= (dy / dist) * force;
              n2.vx += (dx / dist) * force;
              n2.vy += (dy / dist) * force;
            }
          }
        }

        // Link Attraction Springs
        for (let i = 0; i < links.length; i++) {
          const l = links[i];
          const dx = l.targetNode.x - l.sourceNode.x;
          const dy = l.targetNode.y - l.sourceNode.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const targetDist = 110;
          const force = (dist - targetDist) * 0.035;
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;

          l.sourceNode.vx += fx;
          l.sourceNode.vy += fy;
          l.targetNode.vx -= fx;
          l.targetNode.vy -= fy;
        }

        // Center Gravity & Dampening
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          if (n === draggedNodeRef.current) continue;

          // Pull towards canvas center
          n.vx += (centerX - n.x) * 0.003;
          n.vy += (centerY - n.y) * 0.003;

          // Friction damping
          n.vx *= 0.85;
          n.vy *= 0.85;

          n.x += n.vx;
          n.y += n.vy;
        }
      }

      // 2. Clear & Draw
      ctx.clearRect(0, 0, width, height);

      // Background
      ctx.save();
      ctx.translate(transform.x, transform.y);
      ctx.scale(transform.k, transform.k);

      // Draw Links
      for (let i = 0; i < links.length; i++) {
        const link = links[i];
        const { sourceNode: s, targetNode: t, type } = link;
        const isHighlighted =
          s.id === selectedNodeId ||
          t.id === selectedNodeId ||
          s.id === hoveredNode?.id ||
          t.id === hoveredNode?.id;

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(t.x, t.y);
        ctx.strokeStyle = isHighlighted ? '#c5a059' : '#222222';
        ctx.lineWidth = (isHighlighted ? 2 : 1.2) / transform.k;
        ctx.stroke();

        // Draw directional arrow midway
        const midX = (s.x + t.x) / 2;
        const midY = (s.y + t.y) / 2;
        const angle = Math.atan2(t.y - s.y, t.x - s.x);

        ctx.save();
        ctx.translate(midX, midY);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-6 / transform.k, -3 / transform.k);
        ctx.lineTo(-6 / transform.k, 3 / transform.k);
        ctx.fillStyle = isHighlighted ? '#c5a059' : '#444444';
        ctx.fill();
        ctx.restore();

        // Relationship label (if zoomed in or hovered)
        if (transform.k > 0.85) {
          ctx.save();
          ctx.font = `${Math.max(9, 10 / transform.k)}px JetBrains Mono, monospace`;
          ctx.fillStyle = isHighlighted ? '#d4b26f' : '#666666';
          ctx.textAlign = 'center';
          ctx.fillText(type, midX, midY - 6 / transform.k);
          ctx.restore();
        }
      }

      // Draw Nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const isSelected = node.id === selectedNodeId;
        const isHovered = hoveredNode?.id === node.id;
        const colors = TYPE_COLORS[node.type] || { bg: '#888888', stroke: '#aaaaaa' };

        // Glow ring for selected or hovered
        if (isSelected || isHovered) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + 6, 0, 2 * Math.PI);
          ctx.fillStyle = isSelected ? 'rgba(197, 160, 89, 0.35)' : 'rgba(255, 255, 255, 0.15)';
          ctx.fill();
        }

        // Node Circle Body
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, 2 * Math.PI);
        ctx.fillStyle = colors.bg;
        ctx.fill();
        ctx.lineWidth = isSelected ? 3 : 2;
        ctx.strokeStyle = isSelected ? '#ffffff' : colors.stroke;
        ctx.stroke();

        // Node Label Text
        ctx.save();
        ctx.font = `600 ${node.type === 'Student' || node.type === 'JobRole' ? '12px' : '11px'} Plus Jakarta Sans, sans-serif`;
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Truncate long labels for aesthetic rendering
        const displayLabel = node.label.length > 18 ? node.label.substring(0, 16) + '…' : node.label;
        ctx.fillText(displayLabel, node.x, node.y + node.radius + 12);

        // Type tag badge below
        ctx.font = '500 9px JetBrains Mono, monospace';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.fillText(node.type, node.x, node.y + node.radius + 23);
        ctx.restore();
      }

      ctx.restore();

      animationFrameRef.current = requestAnimationFrame(tick);
    };

    animationFrameRef.current = requestAnimationFrame(tick);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [transform, selectedNodeId, hoveredNode]);

  // Handle Canvas Resize
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current && canvasRef.current) {
        canvasRef.current.width = containerRef.current.clientWidth;
        canvasRef.current.height = containerRef.current.clientHeight;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Screen Coordinates to Simulation Coordinates
  const toSimCoords = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return { x: 0, y: 0 };
      const rect = canvas.getBoundingClientRect();
      const screenX = clientX - rect.left;
      const screenY = clientY - rect.top;
      return {
        x: (screenX - transform.x) / transform.k,
        y: (screenY - transform.y) / transform.k
      };
    },
    [transform]
  );

  // Mouse / Pointer Event Handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const coords = toSimCoords(e.clientX, e.clientY);
    const nodes = simNodesRef.current;

    // Check if clicked a node
    let hitNode: SimNode | null = null;
    for (let i = nodes.length - 1; i >= 0; i--) {
      const n = nodes[i];
      const dx = n.x - coords.x;
      const dy = n.y - coords.y;
      if (Math.sqrt(dx * dx + dy * dy) <= n.radius + 5) {
        hitNode = n;
        break;
      }
    }

    if (hitNode) {
      isDraggingRef.current = true;
      draggedNodeRef.current = hitNode;
      if (onNodeClick) onNodeClick(hitNode);
    } else {
      isPanningRef.current = true;
      panStartRef.current = { x: e.clientX - transform.x, y: e.clientY - transform.y };
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const coords = toSimCoords(e.clientX, e.clientY);

    if (isDraggingRef.current && draggedNodeRef.current) {
      draggedNodeRef.current.x = coords.x;
      draggedNodeRef.current.y = coords.y;
      draggedNodeRef.current.vx = 0;
      draggedNodeRef.current.vy = 0;
    } else if (isPanningRef.current) {
      setTransform((prev) => ({
        ...prev,
        x: e.clientX - panStartRef.current.x,
        y: e.clientY - panStartRef.current.y
      }));
    } else {
      // Hover detection
      const nodes = simNodesRef.current;
      let hit: SimNode | null = null;
      for (let i = nodes.length - 1; i >= 0; i--) {
        const n = nodes[i];
        const dx = n.x - coords.x;
        const dy = n.y - coords.y;
        if (Math.sqrt(dx * dx + dy * dy) <= n.radius + 5) {
          hit = n;
          break;
        }
      }
      setHoveredNode(hit);
    }
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
    draggedNodeRef.current = null;
    isPanningRef.current = false;
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.1 : 0.9;
    const newK = Math.max(0.3, Math.min(2.8, transform.k * zoomFactor));

    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    setTransform((prev) => ({
      k: newK,
      x: mouseX - (mouseX - prev.x) * (newK / prev.k),
      y: mouseY - (mouseY - prev.y) * (newK / prev.k)
    }));
  };

  const handleResetZoom = () => {
    setTransform({ x: 0, y: 0, k: 1 });
  };

  const handleExportPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `skillgraph-career-visualization-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const toggleFilter = (type: string) => {
    setActiveFilters((prev) => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-2xl border border-white/10 bg-[#0a0a0a] overflow-hidden shadow-inner flex flex-col"
      style={{ height }}
    >
      {/* Interactive Controls Overlay */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
        <div className="flex items-center gap-1 rounded-xl bg-[#111111]/90 border border-white/10 p-1 backdrop-blur-md shadow-lg">
          <button
            onClick={() => setTransform((prev) => ({ ...prev, k: Math.min(2.8, prev.k * 1.2) }))}
            className="p-2 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            onClick={() => setTransform((prev) => ({ ...prev, k: Math.max(0.3, prev.k * 0.8) }))}
            className="p-2 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            onClick={handleResetZoom}
            className="p-2 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            title="Reset Zoom & Pan"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            onClick={handleExportPNG}
            className="p-2 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            title="Export Graph PNG"
          >
            <Download className="h-4 w-4" />
          </button>
        </div>

        {/* Filter Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowFilterDropdown(!showFilterDropdown)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#111111]/90 border border-white/10 text-xs font-medium text-white/80 hover:bg-white/5 backdrop-blur-md shadow-lg transition-colors"
          >
            <Filter className="h-3.5 w-3.5 text-[#c5a059]" />
            Node Filter
          </button>

          {showFilterDropdown && (
            <div className="absolute top-11 left-0 z-20 w-48 rounded-xl border border-white/10 bg-[#141414] p-3 shadow-2xl backdrop-blur-md space-y-2 text-xs">
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block pb-1 border-b border-white/10">
                Filter by Node Type
              </span>
              {Object.keys(TYPE_COLORS).map((type) => (
                <label key={type} className="flex items-center gap-2 cursor-pointer text-white/80 hover:text-white">
                  <input
                    type="checkbox"
                    checked={activeFilters[type] !== false}
                    onChange={() => toggleFilter(type)}
                    className="rounded border-white/20 bg-white/5 text-[#c5a059] focus:ring-[#c5a059]/30"
                  />
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: TYPE_COLORS[type].bg }}
                  />
                  {TYPE_COLORS[type].label}
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Legend Overlay at Bottom */}
      <div className="absolute bottom-4 left-4 z-10 hidden sm:flex items-center gap-3 rounded-xl bg-[#111111]/80 border border-white/10 px-4 py-2 backdrop-blur-md text-xs shadow-lg">
        {Object.entries(TYPE_COLORS).map(([type, cfg]) => (
          <div key={type} className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full shadow-sm"
              style={{ backgroundColor: cfg.bg }}
            />
            <span className="text-white/70 font-medium text-[11px]">{cfg.label}</span>
          </div>
        ))}
      </div>

      {/* Canvas Element */}
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        className="w-full h-full cursor-grab active:cursor-grabbing flex-1"
      />
    </div>
  );
}

