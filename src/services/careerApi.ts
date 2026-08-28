// src/services/careerApi.ts
import { request } from './api';
import { JobRole, JobRoleDetail, CareerRecommendation, SkillGapAnalysis } from '../types';

export const careerApi = {
  getAllRoles: () => request<JobRole[]>('/api/careers/roles'),
  getRoleById: (id: string) => request<JobRoleDetail>(`/api/careers/roles/${id}`),
  getRecommendations: (studentId: string) =>
    request<CareerRecommendation[]>(`/api/careers/recommendations/${studentId}`),
  getSkillGap: (roleId: string, studentId: string) =>
    request<SkillGapAnalysis>(`/api/careers/roles/${roleId}/skill-gap?studentId=${studentId}`)
};
