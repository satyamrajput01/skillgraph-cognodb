// server/services/company.service.ts
import { runCypherQuery } from '../db/driver';
import {
  GET_ALL_COMPANIES_CYPHER,
  GET_COMPANY_BY_ID_CYPHER,
  GET_STUDENT_MATCHING_COMPANIES_CYPHER
} from '../queries/companies.cypher';

export class CompanyService {
  async getAllCompanies() {
    const records = await runCypherQuery(GET_ALL_COMPANIES_CYPHER);
    return records;
  }

  async getCompanyById(companyId: string) {
    const records = await runCypherQuery(GET_COMPANY_BY_ID_CYPHER, { companyId });
    if (records.length > 0) return records[0];
    return null;
  }

  async getStudentMatchingCompanies(studentId: string) {
    const records = await runCypherQuery(GET_STUDENT_MATCHING_COMPANIES_CYPHER, { studentId });
    return records;
  }
}

export const companyService = new CompanyService();
