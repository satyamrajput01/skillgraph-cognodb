// server/queries/students.cypher.ts

export const GET_ALL_STUDENTS_CYPHER = `
MATCH (s:Student)
RETURN s
ORDER BY s.name ASC
`;

export const GET_STUDENT_BY_ID_CYPHER = `
MATCH (s:Student {id: $studentId})
RETURN s
`;

export const GET_STUDENT_SKILLS_CYPHER = `
MATCH (s:Student {id: $studentId})-[r:HAS_SKILL]->(skill:Skill)
RETURN 
    skill.id AS id,
    skill.name AS name,
    skill.category AS category,
    skill.description AS description,
    r.level AS level,
    r.years AS years,
    r.verified AS verified
ORDER BY skill.name ASC
`;

export const GET_STUDENT_PROJECTS_CYPHER = `
MATCH (s:Student {id: $studentId})-[r:WORKED_ON]->(p:Project)
OPTIONAL MATCH (p)-[:USES]->(t:Technology)
RETURN 
    p.id AS id,
    p.name AS name,
    p.description AS description,
    p.difficulty AS difficulty,
    p.liveUrl AS liveUrl,
    p.githubUrl AS githubUrl,
    r.role AS role,
    r.contribution AS contribution,
    collect(DISTINCT t.name) AS technologies
ORDER BY p.name ASC
`;
