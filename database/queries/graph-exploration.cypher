// Graph Neighborhood Explorer Query:
// Fetches the 1-hop or 2-hop subgraph around any selected entity (Student, Skill, Project, JobRole, Company, Technology)
// Returns deduplicated nodes and relationships for visual graph rendering.

// Neighborhood around a Student
MATCH (s:Student {id: $studentId})
OPTIONAL MATCH (s)-[r1:HAS_SKILL]->(sk:Skill)
OPTIONAL MATCH (s)-[r2:WORKED_ON]->(p:Project)
OPTIONAL MATCH (sk)-[r3:REQUIRED_FOR]->(role:JobRole)
RETURN s, collect(DISTINCT sk) AS skills, collect(DISTINCT p) AS projects, collect(DISTINCT role) AS roles,
       collect(DISTINCT r1) AS skillRels, collect(DISTINCT r2) AS projectRels, collect(DISTINCT r3) AS roleRels;

// Neighborhood around a Skill
MATCH (sk:Skill {id: $skillId})
OPTIONAL MATCH (s:Student)-[r1:HAS_SKILL]->(sk)
OPTIONAL MATCH (sk)-[r2:REQUIRED_FOR]->(role:JobRole)
OPTIONAL MATCH (sk)-[r3:RELATED_TO]-(relSkill:Skill)
OPTIONAL MATCH (tech:Technology)-[r4:DEVELOPS]->(sk)
RETURN sk, collect(DISTINCT s) AS students, collect(DISTINCT role) AS roles, collect(DISTINCT relSkill) AS relatedSkills, collect(DISTINCT tech) AS technologies,
       collect(DISTINCT r1) AS studentRels, collect(DISTINCT r2) AS roleRels, collect(DISTINCT r3) AS relatedRels, collect(DISTINCT r4) AS techRels;
