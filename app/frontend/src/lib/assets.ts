import api from './api';
import { Asset, CreateAssetRequest } from '@/types/assets';

export const assetsApi = {
  getAll: async (): Promise<Asset[]> => {
    const response = await api.get('/assets');
    return response.data;
  },

  getById: async (id: string): Promise<Asset> => {
    const response = await api.get(`/assets/${id}`);
    return response.data;
  },

  create: async (asset: CreateAssetRequest): Promise<Asset> => {
    const response = await api.post('/assets', asset);
    return response.data;
  },

  update: async (id: string, asset: Partial<CreateAssetRequest>): Promise<Asset> => {
    const response = await api.patch(`/assets/${id}`, asset);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/assets/${id}`);
  },

  getStatistics: async () => {
    const response = await api.get('/assets/statistics');
    return response.data;
  },

  getMyAssets: async (): Promise<Asset[]> => {
    const response = await api.get('/assets/my-assets');
    return response.data;
  },
};
