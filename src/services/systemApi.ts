// src/services/systemApi.ts
import { request } from './api';
import { DatabaseHealth } from '../types';

export const systemApi = {
  getHealth: async (): Promise<DatabaseHealth> => {
    try {
      return await request<DatabaseHealth>('/api/health');
    } catch (error: any) {
      return {
        status: 'error',
        database: 'unavailable',
        engine: 'CognoDB / Neo4j Bolt',
        details: {
          isConfigured: false,
          isConnected: false,
          uri: null,
          username: 'cognodb',
          error: error.message || 'Health check unavailable.'
        }
      };
    }
  },
  retryConnection: () =>
    request<{ success: boolean; error: string | null; status: any }>('/api/retry-connection', {
      method: 'POST'
    }),
  triggerSeed: () =>
    request<{ success: boolean; message: string; result: any }>('/api/seed', {
      method: 'POST'
    })
};
