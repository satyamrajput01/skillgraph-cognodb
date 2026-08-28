// Career Recommendation Multi-Hop Traversal (Student -> Skill -> JobRole)
// Evaluates career readiness by matching student's acquired skills against job role requirements.

MATCH (role:JobRole)
OPTIONAL MATCH (role)<-[req:REQUIRED_FOR]-(requiredSkill:Skill)
WITH role, collect(requiredSkill) AS allRequiredSkills, count(requiredSkill) AS totalRequired

OPTIONAL MATCH (s:Student {id: $studentId})-[has:HAS_SKILL]->(matchingSkill:Skill)-[req2:REQUIRED_FOR]->(role)
WITH role, allRequiredSkills, totalRequired, collect(matchingSkill.name) AS matchedSkillNames, count(matchingSkill) AS matchedCount

RETURN
    role.id AS roleId,
    role.title AS title,
    role.level AS level,
    role.description AS description,
    role.averageSalary AS averageSalary,
    role.openPositions AS openPositions,
    totalRequired,
    matchedCount,
    matchedSkillNames,
    [sk IN allRequiredSkills WHERE NOT sk.name IN matchedSkillNames | sk.name] AS missingSkillNames,
    CASE 
      WHEN totalRequired > 0 THEN round((toFloat(matchedCount) / toFloat(totalRequired)) * 100)
      ELSE 0 
    END AS matchPercentage
ORDER BY matchPercentage DESC, role.title ASC;
