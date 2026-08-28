// server/queries/skillGap.cypher.ts

// Skill Gap Detailed Analysis:
// Traverses JobRole <- REQUIRED_FOR - Skill
// Left joins Student - HAS_SKILL -> Skill
// Traverses Skill - RELATED_TO - Skill to recommend related bridge skills
export const GET_SKILL_GAP_ANALYSIS_CYPHER = `
MATCH (role:JobRole {id: $roleId})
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
    skill.description AS description,
    req.importance AS importance,
    req.minimumLevel AS minimumLevel,
    (has IS NOT NULL) AS hasSkill,
    has.level AS currentLevel,
    has.years AS years,
    has.verified AS verified,
    relatedSkills
ORDER BY 
    CASE req.importance
      WHEN 'High' THEN 1
      WHEN 'Medium' THEN 2
      ELSE 3
    END,
    skill.name ASC
`;
