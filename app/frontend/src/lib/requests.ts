import api from './api';
import { Request, CreateRequestRequest } from '@/types/requests';

export const requestsApi = {
  getAll: async (): Promise<Request[]> => {
    const response = await api.get('/requests');
    return response.data;
  },

  getById: async (id: string): Promise<Request> => {
    const response = await api.get(`/requests/${id}`);
    return response.data;
  },

  create: async (request: CreateRequestRequest): Promise<Request> => {
    const response = await api.post('/requests', request);
    return response.data;
  },

  update: async (id: string, request: Partial<CreateRequestRequest>): Promise<Request> => {
    const response = await api.patch(`/requests/${id}`, request);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/requests/${id}`);
  },

  approve: async (id: string): Promise<Request> => {
    const response = await api.post(`/requests/${id}/approve`);
    return response.data;
  },

  reject: async (id: string, rejectionReason?: string): Promise<Request> => {
    const response = await api.post(`/requests/${id}/reject`, { rejectionReason });
    return response.data;
  },

  getStatistics: async () => {
    const response = await api.get('/requests/statistics');
    return response.data;
  },

  getMyRequests: async (): Promise<Request[]> => {
    const response = await api.get('/requests/my-requests');
    return response.data;
  },
};
