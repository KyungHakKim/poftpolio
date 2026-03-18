import axios from 'axios';
import type { Asset, AssetFormData, Summary } from '../types/asset';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api` : '/api',
});

interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

export const getAssets = async (): Promise<Asset[]> => {
  const { data } = await api.get<ApiResponse<Asset[]>>('/assets');
  return data.data;
};

export const createAsset = async (payload: AssetFormData): Promise<Asset> => {
  const { data } = await api.post<ApiResponse<Asset>>('/assets', payload);
  return data.data;
};

export const updateAsset = async (id: string, payload: AssetFormData): Promise<Asset> => {
  const { data } = await api.put<ApiResponse<Asset>>(`/assets/${id}`, payload);
  return data.data;
};

export const deleteAsset = async (id: string): Promise<void> => {
  await api.delete(`/assets/${id}`);
};

export const getSummary = async (): Promise<Summary> => {
  const { data } = await api.get<ApiResponse<Summary>>('/assets/summary');
  return data.data;
};
