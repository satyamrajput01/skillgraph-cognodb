// Multi-Hop Project Traversal:
// Project -> USES -> Technology -> DEVELOPS -> Skill
// Traverses through projects to inspect technologies used and foundational skills developed.

MATCH (p:Project {id: $projectId})
OPTIONAL MATCH (p)-[u:USES]->(tech:Technology)-[:DEVELOPS]->(skill:Skill)
OPTIONAL MATCH (s:Student)-[w:WORKED_ON]->(p)

RETURN
    p.id AS projectId,
    p.name AS projectName,
    p.description AS description,
    p.difficulty AS difficulty,
    collect(DISTINCT {
      techId: tech.id,
      techName: tech.name,
      techCategory: tech.category,
      importance: u.importance,
      skillsDeveloped: collect(DISTINCT skill.name)
    }) AS technologies,
    collect(DISTINCT skill.name) AS allSkillsDeveloped,
    collect(DISTINCT {
      studentId: s.id,
      studentName: s.name,
      role: w.role,
      contribution: w.contribution
    }) AS contributors;
