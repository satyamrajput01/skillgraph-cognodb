// src/services/graphApi.ts
import { request } from './api';
import { GraphData, GlobalStats } from '../types';

export const graphApi = {
  getStats: () => request<GlobalStats>('/api/graph/stats'),
  getGlobalGraph: () => request<GraphData>('/api/graph/global'),
  getStudentGraph: (id: string) => request<GraphData>(`/api/graph/student/${id}`),
  getSkillGraph: (id: string) => request<GraphData>(`/api/graph/skill/${id}`),
  getRoleGraph: (id: string) => request<GraphData>(`/api/graph/role/${id}`),
  getProjectGraph: (id: string) => request<GraphData>(`/api/graph/project/${id}`),
  getCompanyGraph: (id: string) => request<GraphData>(`/api/graph/company/${id}`)
};
