// src/services/companyApi.ts
import { request } from './api';
import { Company, CompanyDetail, StudentCompanyMatch } from '../types';

export const companyApi = {
  getAll: () => request<Company[]>('/api/companies'),
  getById: (id: string) => request<CompanyDetail>(`/api/companies/${id}`),
  getStudentMatchingCompanies: (studentId: string) =>
    request<StudentCompanyMatch[]>(`/api/careers/${studentId}/companies`)
};
