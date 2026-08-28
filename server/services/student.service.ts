// server/services/student.service.ts
import { runCypherQuery } from '../db/driver';
import {
  GET_ALL_STUDENTS_CYPHER,
  GET_STUDENT_BY_ID_CYPHER,
  GET_STUDENT_SKILLS_CYPHER,
  GET_STUDENT_PROJECTS_CYPHER
} from '../queries/students.cypher';

export class StudentService {
  async getAllStudents() {
    const records = await runCypherQuery(GET_ALL_STUDENTS_CYPHER);
    return records.map((r) => r.s);
  }

  async getStudentById(studentId: string) {
    const records = await runCypherQuery(GET_STUDENT_BY_ID_CYPHER, { studentId });
    if (records.length > 0) return records[0].s;
    return null;
  }

  async getStudentSkills(studentId: string) {
    const records = await runCypherQuery(GET_STUDENT_SKILLS_CYPHER, { studentId });
    return records.map((r) => ({
      id: r.id,
      name: r.name,
      category: r.category,
      description: r.description,
      level: r.level,
      years: r.years,
      verified: r.verified
    }));
  }

  async getStudentProjects(studentId: string) {
    const records = await runCypherQuery(GET_STUDENT_PROJECTS_CYPHER, { studentId });
    return records.map((r) => ({
      id: r.id,
      name: r.name,
      description: r.description,
      difficulty: r.difficulty,
      liveUrl: r.liveUrl,
      githubUrl: r.githubUrl,
      role: r.role,
      contribution: r.contribution,
      technologies: r.technologies || []
    }));
  }
}

export const studentService = new StudentService();
