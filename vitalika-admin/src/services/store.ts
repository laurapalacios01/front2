import api from './api';

export interface Product {
  id: string;
  title: string;
  category: string;
  description: string;
  price: number;
  purchases: number;
  image: string;
  status: 'active' | 'inactive';
}

export const storeService = {
  getProducts: async () => {
    const response = await api.get<Product[]>('/store/products');
    return response.data;
  },

  getProductById: async (id: string) => {
    const response = await api.get<Product>(`/store/products/${id}`);
    return response.data;
  },

  createProduct: async (productData: Partial<Product>) => {
    const response = await api.post<Product>('/store/products', productData);
    return response.data;
  },

  updateProduct: async (id: string, productData: Partial<Product>) => {
    const response = await api.put<Product>(`/store/products/${id}`, productData);
    return response.data;
  },

  deleteProduct: async (id: string) => {
    await api.delete(`/store/products/${id}`);
  },
};