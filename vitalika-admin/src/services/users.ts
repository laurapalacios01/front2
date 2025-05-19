import api from './api';

interface UserResponse {
  data: User[];
  count: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  country: string;
  city: string;
  comuna: string | null;
  created_at: string;
}

export const userService = {
  getUsers: async () => {
    const response = await api.get<UserResponse>('/users/');
    return response.data.data;
  },

  getUserById: async (id: string) => {
    const response = await api.get<User>(`/users/${id}`);
    return response.data;
  },

  createUser: async (userData: Partial<User>) => {
    const response = await api.post<User>('/users', userData);
    return response.data;
  },

  updateUser: async (id: string, userData: Partial<User>) => {
    const response = await api.put<User>(`/users/${id}`, userData);
    return response.data;
  },

  deleteUser: async (id: string) => {
    await api.delete(`/users/${id}`);
  },
};