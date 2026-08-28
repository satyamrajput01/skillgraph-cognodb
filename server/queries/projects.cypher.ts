// server/queries/projects.cypher.ts

// Project directory listing.
// Rows are collapsed with WITH before each OPTIONAL MATCH so the
// technologies x students cross-product can never duplicate collected records,
// and unmatched OPTIONAL rows are filtered out of the contributors list
// (a bare collect(DISTINCT {map}) would otherwise keep one junk
// {studentId: null, ...} entry for projects without contributors).
export const GET_ALL_PROJECTS_CYPHER = `
MATCH (p:Project)
OPTIONAL MATCH (p)-[:USES]->(t:Technology)
OPTIONAL MATCH (t)-[:DEVELOPS]->(sk:Skill)
WITH p,
     collect(DISTINCT t.name) AS technologies,
     collect(DISTINCT sk.name) AS skillsDeveloped
OPTIONAL MATCH (s:Student)-[w:WORKED_ON]->(p)
WITH p, technologies, skillsDeveloped,
     [c IN collect(DISTINCT {
       studentId: s.id,
       name: s.name,
       role: w.role
     }) WHERE c.studentId IS NOT NULL] AS contributors
RETURN
    p.id AS id,
    p.name AS name,
    p.description AS description,
    p.difficulty AS difficulty,
    technologies,
    skillsDeveloped,
    contributors
ORDER BY p.name ASC
`;

// Multi-hop Project Traversal:
// Project -> USES -> Technology -> DEVELOPS -> Skill
// Student -> WORKED_ON -> Project
//
// Aggregation is staged (global skills -> per-tech skills -> contributors) so
// every OPTIONAL MATCH starts from single-row granularity. This guarantees
// exactly one record per project with no duplicated entries, even when a
// project has technologies but no students (or vice versa).
export const GET_PROJECT_BY_ID_CYPHER = `
MATCH (p:Project {id: $projectId})

// Stage 1: distinct skill names developed across the whole project
// neighborhood: (Project)-[:USES]->(Technology)-[:DEVELOPS]->(Skill)
OPTIONAL MATCH (p)-[:USES]->(t:Technology)
OPTIONAL MATCH (t)-[:DEVELOPS]->(sk:Skill)
WITH p, collect(DISTINCT sk.name) AS allSkillsDeveloped

// Stage 2: per-technology detail (id, name, category, importance, skills)
OPTIONAL MATCH (p)-[u:USES]->(t2:Technology)
OPTIONAL MATCH (t2)-[:DEVELOPS]->(sk2:Skill)
WITH p, allSkillsDeveloped, t2, u, collect(DISTINCT sk2.name) AS techSkills
WITH p, allSkillsDeveloped,
     [x IN collect(DISTINCT {
       id: t2.id,
       name: t2.name,
       category: t2.category,
       importance: u.importance,
       skills: techSkills
     }) WHERE x.id IS NOT NULL] AS techStack

// Stage 3: student contributors (Student)-[:WORKED_ON]->(Project)
OPTIONAL MATCH (s:Student)-[w:WORKED_ON]->(p)
WITH p, allSkillsDeveloped, techStack,
     [c IN collect(DISTINCT {
       studentId: s.id,
       name: s.name,
       university: s.university,
       role: w.role,
       contribution: w.contribution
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
    studentContributors
`;