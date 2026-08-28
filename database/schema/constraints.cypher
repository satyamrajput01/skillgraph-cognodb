// database/schema/constraints.cypher
// Uniqueness constraints for SkillGraph entities (CognoDB / Neo4j openCypher)

CREATE CONSTRAINT student_id_unique IF NOT EXISTS
FOR (s:Student) REQUIRE s.id IS UNIQUE;

CREATE CONSTRAINT skill_id_unique IF NOT EXISTS
FOR (sk:Skill) REQUIRE sk.id IS UNIQUE;

CREATE CONSTRAINT project_id_unique IF NOT EXISTS
FOR (p:Project) REQUIRE p.id IS UNIQUE;

CREATE CONSTRAINT technology_id_unique IF NOT EXISTS
FOR (t:Technology) REQUIRE t.id IS UNIQUE;

CREATE CONSTRAINT job_role_id_unique IF NOT EXISTS
FOR (r:JobRole) REQUIRE r.id IS UNIQUE;

CREATE CONSTRAINT company_id_unique IF NOT EXISTS
FOR (c:Company) REQUIRE c.id IS UNIQUE;
