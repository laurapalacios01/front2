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

  createProduct: async (productData: FormData) => {
    const response = await api.post<Product>('/rewards/', productData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  updateProduct: async (id: string, productData: FormData) => {
    const response = await api.patch<Product>(`/rewards/${id}`, productData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  deleteProduct: async (id: string) => {
    await api.delete(`/rewards/${id}`);
  },
};