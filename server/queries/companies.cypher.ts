// server/queries/companies.cypher.ts

export const GET_ALL_COMPANIES_CYPHER = `
MATCH (c:Company)
OPTIONAL MATCH (r:JobRole)-[h:HIRES_FOR]->(c)
RETURN 
    c.id AS id,
    c.name AS name,
    c.industry AS industry,
    c.location AS location,
    c.size AS size,
    c.hiringStatus AS hiringStatus,
    collect(DISTINCT {
      roleId: r.id,
      title: r.title,
      demand: h.demand,
      openCount: h.openCount
    }) AS hiringRoles,
    count(DISTINCT r) AS totalRolesCount
ORDER BY c.name ASC
`;

export const GET_COMPANY_BY_ID_CYPHER = `
MATCH (c:Company {id: $companyId})
OPTIONAL MATCH (r:JobRole)-[h:HIRES_FOR]->(c)
OPTIONAL MATCH (sk:Skill)-[:REQUIRED_FOR]->(r)
OPTIONAL MATCH (s:Student)-[:HAS_SKILL]->(sk)
RETURN 
    c.id AS id,
    c.name AS name,
    c.industry AS industry,
    c.location AS location,
    c.size AS size,
    c.hiringStatus AS hiringStatus,
    collect(DISTINCT {
      roleId: r.id,
      title: r.title,
      level: r.level,
      demand: h.demand,
      openCount: h.openCount
    }) AS connectedRoles,
    collect(DISTINCT sk.name) AS requiredSkills,
    collect(DISTINCT {
      studentId: s.id,
      studentName: s.name,
      university: s.university
    }) AS matchedCandidatePool
`;

// Multi-hop Company Discovery for a Student:
// Student -> HAS_SKILL -> Skill -> REQUIRED_FOR -> JobRole -> HIRES_FOR -> Company
export const GET_STUDENT_MATCHING_COMPANIES_CYPHER = `
MATCH (s:Student {id: $studentId})-[has:HAS_SKILL]->(skill:Skill)-[:REQUIRED_FOR]->(role:JobRole)-[h:HIRES_FOR]->(company:Company)
WITH company, role, h, collect(DISTINCT skill.name) AS roleMatchedSkills, count(DISTINCT skill) AS roleSkillCount
RETURN 
    company.id AS id,
    company.name AS name,
    company.industry AS industry,
    company.location AS location,
    company.size AS size,
    company.hiringStatus AS hiringStatus,
    collect(DISTINCT {
      roleId: role.id,
      roleTitle: role.title,
      demand: h.demand,
      matchedSkills: roleMatchedSkills,
      matchedCount: roleSkillCount
    }) AS matchingRoles,
    sum(roleSkillCount) AS totalSkillPoints
ORDER BY totalSkillPoints DESC, company.name ASC
`;
