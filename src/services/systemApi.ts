// src/services/systemApi.ts
import { request } from './api';
import { DatabaseHealth } from '../types';

export const systemApi = {
  getHealth: () => request<DatabaseHealth>('/api/health'),
  retryConnection: () =>
    request<{ success: boolean; error: string | null; status: any }>('/api/retry-connection', {
      method: 'POST'
    }),
  triggerSeed: () =>
    request<{ success: boolean; message: string; result: any }>('/api/seed', {
      method: 'POST'
    })
};
