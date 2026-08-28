// Multi-Hop Company Traversal:
// Student -> HAS_SKILL -> Skill -> REQUIRED_FOR -> JobRole -> HIRES_FOR -> Company
// Discovers companies hiring for roles matching the student's current skill profile.

MATCH (s:Student {id: $studentId})-[has:HAS_SKILL]->(skill:Skill)-[:REQUIRED_FOR]->(role:JobRole)-[h:HIRES_FOR]->(company:Company)
RETURN
    company.id AS companyId,
    company.name AS companyName,
    company.industry AS industry,
    company.location AS location,
    company.size AS size,
    company.hiringStatus AS hiringStatus,
    collect(DISTINCT {
      roleId: role.id,
      roleTitle: role.title,
      demand: h.demand,
      matchingSkillCount: count(DISTINCT skill)
    }) AS matchingRoles,
    collect(DISTINCT skill.name) AS matchedSkills,
    count(DISTINCT skill) AS totalMatchedSkills
ORDER BY totalMatchedSkills DESC, company.name ASC;
