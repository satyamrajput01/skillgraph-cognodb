// server/services/career.service.ts
import { runCypherQuery } from '../db/driver';
import {
  GET_ALL_JOB_ROLES_CYPHER,
  GET_JOB_ROLE_BY_ID_CYPHER,
  GET_CAREER_RECOMMENDATIONS_CYPHER
} from '../queries/career.cypher';
import { GET_SKILL_GAP_ANALYSIS_CYPHER } from '../queries/skillGap.cypher';

export class CareerService {
  async getAllJobRoles() {
    const records = await runCypherQuery(GET_ALL_JOB_ROLES_CYPHER);
    return records;
  }

  async getJobRoleById(roleId: string) {
    const records = await runCypherQuery(GET_JOB_ROLE_BY_ID_CYPHER, { roleId });
    if (records.length > 0) return records[0];
    return null;
  }

  async getCareerRecommendations(studentId: string) {
    const records = await runCypherQuery(GET_CAREER_RECOMMENDATIONS_CYPHER, { studentId });
    return records;
  }

  async getSkillGapAnalysis(studentId: string, roleId: string) {
    const role = await this.getJobRoleById(roleId);
    if (!role) return null;

    const records = await runCypherQuery(GET_SKILL_GAP_ANALYSIS_CYPHER, { studentId, roleId });
    const totalRequired = records.length;
    const ownedCount = records.filter((r) => r.hasSkill).length;
    const matchPercentage = totalRequired > 0 ? Math.round((ownedCount / totalRequired) * 100) : 0;

    return {
      role: {
        id: role.id,
        title: role.title,
        level: role.level,
        description: role.description
      },
      matchPercentage,
      totalRequired,
      ownedCount,
      skills: records
    };
  }
}

export const careerService = new CareerService();
