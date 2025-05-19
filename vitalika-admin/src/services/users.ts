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

  getCurrentUser: async () => {
    const response = await api.get<User>('/users/me');
    return response.data;
  },

  updateCurrentUser: async (userData: Partial<User>) => {
    const response = await api.patch<User>('/users/me', userData);
    return response.data;
  },

  updatePassword: async (currentPassword: string, newPassword: string) => {
    const response = await api.patch('/users/me/password', {
      current_password: currentPassword,
      new_password: newPassword
    });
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