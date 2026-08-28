// src/services/studentApi.ts
import { request } from './api';
import { Student, StudentSkill, StudentProject } from '../types';

export const studentApi = {
  getAll: () => request<Student[]>('/api/students'),
  getById: (id: string) => request<Student>(`/api/students/${id}`),
  getSkills: (id: string) => request<StudentSkill[]>(`/api/students/${id}/skills`),
  getProjects: (id: string) => request<StudentProject[]>(`/api/students/${id}/projects`)
};
