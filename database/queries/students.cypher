// Query 1: Get all students
MATCH (s:Student)
RETURN s
ORDER BY s.name;

// Query 2: Get student details by ID
MATCH (s:Student {id: $studentId})
RETURN s;

// Query 3: Get student's acquired skills with proficiency details
MATCH (s:Student {id: $studentId})-[r:HAS_SKILL]->(skill:Skill)
RETURN skill, r
ORDER BY skill.name;

// Query 4: Get student's projects and their contributions
MATCH (s:Student {id: $studentId})-[r:WORKED_ON]->(p:Project)
RETURN p, r
ORDER BY p.name;
