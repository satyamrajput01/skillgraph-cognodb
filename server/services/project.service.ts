// server/services/project.service.ts
import { runCypherQuery } from '../db/driver';
import {
  GET_ALL_PROJECTS_CYPHER,
  GET_PROJECT_BY_ID_CYPHER
} from '../queries/projects.cypher';

export class ProjectService {
  async getAllProjects() {
    const records = await runCypherQuery(GET_ALL_PROJECTS_CYPHER);
    return records;
  }

  async getProjectById(projectId: string) {
    const records = await runCypherQuery(GET_PROJECT_BY_ID_CYPHER, { projectId });
    if (records.length > 0) return records[0];
    return null;
  }
}

export const projectService = new ProjectService();
