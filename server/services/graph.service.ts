// server/services/graph.service.ts
import { runCypherQuery } from '../db/driver';
import {
  GET_GLOBAL_GRAPH_STATS_CYPHER,
  GET_GLOBAL_GRAPH_DATA_CYPHER,
  GET_NEIGHBORHOOD_BY_ID_CYPHER,
  GET_NODE_BY_ID_CYPHER
} from '../queries/graph.cypher';

export class GraphService {
  async getGlobalStats() {
    const nodeCounts = await runCypherQuery(`
      MATCH (n)
      WITH labels(n)[0] AS lbl, count(n) AS cnt
      RETURN lbl, cnt
    `);

    const relCounts = await runCypherQuery(`
      MATCH ()-[r]->()
      RETURN count(r) AS totalRelationships
    `);

    const map = new Map<string, number>();
    for (const row of nodeCounts) {
      map.set(row.lbl, Number(row.cnt) || 0);
    }

    return {
      totalStudents: map.get('Student') || 0,
      totalSkills: map.get('Skill') || 0,
      totalProjects: map.get('Project') || 0,
      totalTechnologies: map.get('Technology') || 0,
      totalJobRoles: map.get('JobRole') || 0,
      totalCompanies: map.get('Company') || 0,
      totalRelationships: Number(relCounts[0]?.totalRelationships) || 0
    };
  }

  async getNeighborhood(
    type: 'Student' | 'Skill' | 'Project' | 'JobRole' | 'Company' | 'Technology' | 'Global',
    id?: string
  ) {
    const nodesMap = new Map<string, any>();
    const links: any[] = [];
    const linkSet = new Set<string>();

    let records: any[] = [];

    if (type === 'Global' || !id || id === 'all') {
      records = await runCypherQuery(GET_GLOBAL_GRAPH_DATA_CYPHER);
    } else {
      records = await runCypherQuery(GET_NEIGHBORHOOD_BY_ID_CYPHER, { id });

      // If the node has no multi-hop connections or records returned, ensure center node is present
      if (records.length === 0) {
        const centerNodeRecs = await runCypherQuery(GET_NODE_BY_ID_CYPHER, { id });
        if (centerNodeRecs.length > 0) {
          const cn = centerNodeRecs[0];
          nodesMap.set(cn.id, {
            id: cn.id,
            label: cn.label || cn.id,
            type: cn.type || type,
            properties: cn.properties || {}
          });
        }
      }
    }

    for (const r of records) {
      if (r.srcId && !nodesMap.has(r.srcId)) {
        nodesMap.set(r.srcId, {
          id: r.srcId,
          label: r.srcLabel || r.srcId,
          type: r.srcType,
          properties: r.srcProps || {}
        });
      }

      if (r.tgtId && !nodesMap.has(r.tgtId)) {
        nodesMap.set(r.tgtId, {
          id: r.tgtId,
          label: r.tgtLabel || r.tgtId,
          type: r.tgtType,
          properties: r.tgtProps || {}
        });
      }

      if (r.srcId && r.tgtId) {
        const linkKey = `${r.srcId}->${r.tgtId}:${r.relType}`;
        if (!linkSet.has(linkKey)) {
          linkSet.add(linkKey);
          links.push({
            source: r.srcId,
            target: r.tgtId,
            type: r.relType,
            properties: r.relProps || {}
          });
        }
      }
    }

    return {
      nodes: Array.from(nodesMap.values()),
      links
    };
  }
}

export const graphService = new GraphService();
