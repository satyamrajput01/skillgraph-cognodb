// database/schema/indexes.cypher
// Performance indexes for frequent graph traversal lookups

CREATE INDEX student_name_idx IF NOT EXISTS
FOR (s:Student) ON (s.name);

CREATE INDEX skill_name_idx IF NOT EXISTS
FOR (sk:Skill) ON (sk.name);

CREATE INDEX skill_category_idx IF NOT EXISTS
FOR (sk:Skill) ON (sk.category);

CREATE INDEX job_role_title_idx IF NOT EXISTS
FOR (r:JobRole) ON (r.title);

CREATE INDEX company_name_idx IF NOT EXISTS
FOR (c:Company) ON (c.name);

CREATE INDEX project_name_idx IF NOT EXISTS
FOR (p:Project) ON (p.name);
