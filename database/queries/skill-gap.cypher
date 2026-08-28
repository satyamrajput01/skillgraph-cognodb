// Skill-Gap Analysis Query for a Target Job Role and Student
// Traverses: (JobRole)<-[:REQUIRED_FOR]-(Skill) and optionally checks (Student)-[:HAS_SKILL]->(Skill)
// Also finds related skills to help the student upskill efficiently.

MATCH (role:JobRole {id: $roleId})<-[req:REQUIRED_FOR]-(required:Skill)
OPTIONAL MATCH (student:Student {id: $studentId})-[has:HAS_SKILL]->(required)
OPTIONAL MATCH (required)-[rel:RELATED_TO]-(related:Skill)

RETURN
    required.id AS skillId,
    required.name AS skillName,
    required.category AS category,
    required.description AS description,
    req.importance AS importance,
    req.minimumLevel AS minimumLevel,
    (has IS NOT NULL) AS hasSkill,
    has.level AS currentLevel,
    has.years AS yearsExperience,
    has.verified AS verified,
    collect(DISTINCT {
      id: related.id,
      name: related.name,
      category: related.category,
      strength: rel.strength
    })[0..3] AS recommendedRelatedSkills
ORDER BY 
    CASE req.importance 
      WHEN 'High' THEN 1 
      WHEN 'Medium' THEN 2 
      ELSE 3 
    END, 
    required.name ASC;
