// server/queries/career.cypher.ts

export const GET_ALL_JOB_ROLES_CYPHER = `
MATCH (role:JobRole)
OPTIONAL MATCH (skill:Skill)-[req:REQUIRED_FOR]->(role)
OPTIONAL MATCH (role)-[h:HIRES_FOR]->(c:Company)
RETURN 
    role.id AS id,
    role.title AS title,
    role.level AS level,
    role.description AS description,
    role.averageSalary AS averageSalary,
    role.openPositions AS openPositions,
    count(DISTINCT skill) AS requiredSkillsCount,
    count(DISTINCT c) AS hiringCompaniesCount
ORDER BY role.title ASC
`;

export const GET_JOB_ROLE_BY_ID_CYPHER = `
MATCH (role:JobRole {id: $roleId})
OPTIONAL MATCH (skill:Skill)-[req:REQUIRED_FOR]->(role)
OPTIONAL MATCH (role)-[h:HIRES_FOR]->(c:Company)
RETURN 
    role.id AS id,
    role.title AS title,
    role.level AS level,
    role.description AS description,
    role.averageSalary AS averageSalary,
    role.openPositions AS openPositions,
    collect(DISTINCT {
      id: skill.id,
      name: skill.name,
      category: skill.category,
      importance: req.importance,
      minimumLevel: req.minimumLevel
    }) AS requiredSkills,
    collect(DISTINCT {
      id: c.id,
      name: c.name,
      industry: c.industry,
      location: c.location,
      demand: h.demand,
      openCount: h.openCount
    }) AS hiringCompanies
`;

// Multi-hop Career Recommendations for a Student:
// Traverses Student -> HAS_SKILL -> Skill -> REQUIRED_FOR -> JobRole
export const GET_CAREER_RECOMMENDATIONS_CYPHER = `
MATCH (role:JobRole)
OPTIONAL MATCH (requiredSkill:Skill)-[req:REQUIRED_FOR]->(role)
WITH role, collect(requiredSkill) AS allRequiredSkills, count(requiredSkill) AS totalRequired

OPTIONAL MATCH (s:Student {id: $studentId})-[has:HAS_SKILL]->(matchedSkill:Skill)-[:REQUIRED_FOR]->(role)
WITH role, allRequiredSkills, totalRequired, collect(matchedSkill) AS matchedSkills, count(matchedSkill) AS matchedCount

OPTIONAL MATCH (role)-[h:HIRES_FOR]->(comp:Company)
WITH role, allRequiredSkills, totalRequired, matchedSkills, matchedCount, collect(DISTINCT comp.name) AS topHiringCompanies

RETURN
    role.id AS id,
    role.title AS title,
    role.level AS level,
    role.description AS description,
    role.averageSalary AS averageSalary,
    role.openPositions AS openPositions,
    totalRequired,
    matchedCount,
    [sk IN matchedSkills | sk.name] AS matchedSkillNames,
    [sk IN allRequiredSkills WHERE NOT sk.id IN [m IN matchedSkills | m.id] | sk.name] AS missingSkillNames,
    topHiringCompanies,
    CASE 
      WHEN totalRequired > 0 THEN round((toFloat(matchedCount) / toFloat(totalRequired)) * 100)
      ELSE 0 
    END AS matchPercentage
ORDER BY matchPercentage DESC, role.title ASC
`;
