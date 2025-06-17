import api from './api';

export interface User {
  id: string;
  name: string;
  birthdate: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  comuna: string;
  lives_with: string;
  medications: string;
  physical_activity: string;
  activity_freq: string;
  disease: string;
  physical_pain: string;
  vits: number;
  is_superuser: boolean;
  is_active: boolean;
}

interface UserResponse {
  data: User[];
  count: number;
}

export const userService = {
  getUsers: async () => {
    const response = await api.get<UserResponse>('/users/');
    return response.data;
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
    try {
      const response = await api.patch<User>('/users/me', userData);
      return response.data;
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  },

  updatePassword: async (currentPassword: string, newPassword: string) => {
    try {
      const response = await api.patch('/users/me/password', {
        current_password: currentPassword,
        new_password: newPassword
      });
      return response.data;
    } catch (error) {
      console.error('Error updating password:', error);
      throw error;
    }
  },

  makeAdmin: async (id: string) => {
    const response = await api.post(`/users/${id}/make-admin`);
    return response.data;
  },

  banUser: async (id: string) => {
    const response = await api.patch(`/users/${id}/deactivate`);
    return response.data;
  },

  activateUser: async (id: string) => {
    const response = await api.patch(`/users/${id}/activate`);
    return response.data;
  },
};