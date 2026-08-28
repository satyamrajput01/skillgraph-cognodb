// server/queries/graph.cypher.ts

export const GET_GRAPH_BY_STUDENT_CYPHER = `
MATCH (s:Student {id: $studentId})
OPTIONAL MATCH (s)-[r1:HAS_SKILL]->(sk:Skill)
OPTIONAL MATCH (s)-[r2:WORKED_ON]->(p:Project)
OPTIONAL MATCH (p)-[r3:USES]->(t:Technology)
OPTIONAL MATCH (sk)-[r4:REQUIRED_FOR]->(role:JobRole)
OPTIONAL MATCH (role)-[r5:HIRES_FOR]->(comp:Company)
RETURN 
    s,
    collect(DISTINCT sk) AS skills,
    collect(DISTINCT p) AS projects,
    collect(DISTINCT t) AS technologies,
    collect(DISTINCT role) AS roles,
    collect(DISTINCT comp) AS companies
`;

export const GET_GRAPH_BY_SKILL_CYPHER = `
MATCH (sk:Skill {id: $skillId})
OPTIONAL MATCH (s:Student)-[r1:HAS_SKILL]->(sk)
OPTIONAL MATCH (sk)-[r2:REQUIRED_FOR]->(role:JobRole)
OPTIONAL MATCH (sk)-[r3:RELATED_TO]-(relSkill:Skill)
OPTIONAL MATCH (t:Technology)-[r4:DEVELOPS]->(sk)
OPTIONAL MATCH (role)-[r5:HIRES_FOR]->(c:Company)
RETURN 
    sk,
    collect(DISTINCT s) AS students,
    collect(DISTINCT role) AS roles,
    collect(DISTINCT relSkill) AS relatedSkills,
    collect(DISTINCT t) AS technologies,
    collect(DISTINCT c) AS companies
`;

export const GET_GRAPH_BY_ROLE_CYPHER = `
MATCH (role:JobRole {id: $roleId})
OPTIONAL MATCH (sk:Skill)-[r1:REQUIRED_FOR]->(role)
OPTIONAL MATCH (role)-[r2:HIRES_FOR]->(c:Company)
OPTIONAL MATCH (s:Student)-[r3:HAS_SKILL]->(sk)
RETURN 
    role,
    collect(DISTINCT sk) AS skills,
    collect(DISTINCT c) AS companies,
    collect(DISTINCT s) AS potentialCandidates
`;

export const GET_GRAPH_BY_PROJECT_CYPHER = `
MATCH (p:Project {id: $projectId})
OPTIONAL MATCH (s:Student)-[r1:WORKED_ON]->(p)
OPTIONAL MATCH (p)-[r2:USES]->(t:Technology)
OPTIONAL MATCH (t)-[r3:DEVELOPS]->(sk:Skill)
RETURN 
    p,
    collect(DISTINCT s) AS students,
    collect(DISTINCT t) AS technologies,
    collect(DISTINCT sk) AS skills
`;

export const GET_GRAPH_BY_COMPANY_CYPHER = `
MATCH (c:Company {id: $companyId})
OPTIONAL MATCH (role:JobRole)-[r1:HIRES_FOR]->(c)
OPTIONAL MATCH (sk:Skill)-[r2:REQUIRED_FOR]->(role)
OPTIONAL MATCH (s:Student)-[r3:HAS_SKILL]->(sk)
RETURN 
    c,
    collect(DISTINCT role) AS roles,
    collect(DISTINCT sk) AS skills,
    collect(DISTINCT s) AS matchingStudents
`;

export const GET_GLOBAL_GRAPH_DATA_CYPHER = `
MATCH (source)-[r]->(target)
RETURN 
  labels(source)[0] AS srcType,
  source.id AS srcId,
  coalesce(source.name, source.title) AS srcLabel,
  properties(source) AS srcProps,
  labels(target)[0] AS tgtType,
  target.id AS tgtId,
  coalesce(target.name, target.title) AS tgtLabel,
  properties(target) AS tgtProps,
  type(r) AS relType,
  properties(r) AS relProps
LIMIT 250
`;

export const GET_NEIGHBORHOOD_BY_ID_CYPHER = `
MATCH (center {id: $id})
MATCH path = (center)-[*1..2]-(neighbor)
WITH relationships(path) AS rels
UNWIND rels AS r
WITH DISTINCT r
RETURN 
  labels(startNode(r))[0] AS srcType,
  (startNode(r)).id AS srcId,
  coalesce((startNode(r)).name, (startNode(r)).title) AS srcLabel,
  properties(startNode(r)) AS srcProps,
  labels(endNode(r))[0] AS tgtType,
  (endNode(r)).id AS tgtId,
  coalesce((endNode(r)).name, (endNode(r)).title) AS tgtLabel,
  properties(endNode(r)) AS tgtProps,
  type(r) AS relType,
  properties(r) AS relProps
LIMIT 150
`;

export const GET_NODE_BY_ID_CYPHER = `
MATCH (n {id: $id})
RETURN 
  labels(n)[0] AS type,
  n.id AS id,
  coalesce(n.name, n.title) AS label,
  properties(n) AS properties
LIMIT 1
`;

export const GET_GLOBAL_GRAPH_STATS_CYPHER = `
MATCH (s:Student) WITH count(s) AS totalStudents
MATCH (sk:Skill) WITH totalStudents, count(sk) AS totalSkills
MATCH (p:Project) WITH totalStudents, totalSkills, count(p) AS totalProjects
MATCH (t:Technology) WITH totalStudents, totalSkills, totalProjects, count(t) AS totalTechnologies
MATCH (r:JobRole) WITH totalStudents, totalSkills, totalProjects, totalTechnologies, count(r) AS totalJobRoles
MATCH (c:Company) WITH totalStudents, totalSkills, totalProjects, totalTechnologies, totalJobRoles, count(c) AS totalCompanies
MATCH ()-[rel]->() WITH totalStudents, totalSkills, totalProjects, totalTechnologies, totalJobRoles, totalCompanies, count(rel) AS totalRelationships
RETURN 
    totalStudents,
    totalSkills,
    totalProjects,
    totalTechnologies,
    totalJobRoles,
    totalCompanies,
    totalRelationships
`;

