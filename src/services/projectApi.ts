// src/services/projectApi.ts
import { request } from './api';
import { Project, ProjectDetail } from '../types';

export const projectApi = {
  getAll: () => request<Project[]>('/api/projects'),
  getById: (id: string) => request<ProjectDetail>(`/api/projects/${id}`)
};
