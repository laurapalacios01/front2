import api from './api';

export interface Product {
  id: string;
  name: string;
  type: string;
  cost_in_vits: number;
  description: string;
  image_url?: string | null;
  icon?: string | null;
}

export const storeService = {
  getProducts: async () => {
    const response = await api.get<Product[]>('/rewards/');
    return response.data;
  },

  getProductById: async (id: string) => {
    const response = await api.get<Product>(`/rewards/${id}`);
    return response.data;
  },

  createProduct: async (productData: Omit<Product, 'id'>) => {
    const response = await api.post<Product>('/rewards/', productData);
    return response.data;
  },

  updateProduct: async (id: string, productData: Partial<Product>) => {
    const response = await api.patch<Product>(`/rewards/${id}`, productData);
    return response.data;
  },

  deleteProduct: async (id: string) => {
    await api.delete(`/rewards/${id}`);
  },
};