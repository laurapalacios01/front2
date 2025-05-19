import api from './api';

export interface Snack {
  id: string;
  name: string;
  description: string;
  difficulty: string;
  icon: string | null;
  duration_min: number;
  area: string;
}

export const snackService = {
  getSnacks: async () => {
    const response = await api.get<Snack[]>('/snacks/');
    return response.data;
  },

  getSnackById: async (id: string) => {
    const response = await api.get<Snack>(`/snacks/${id}`);
    return response.data;
  },

  createSnack: async (snackData: Partial<Snack>) => {
    const response = await api.post<Snack>('/snacks/', snackData);
    return response.data;
  },

  updateSnack: async (id: string, snackData: Partial<Snack>) => {
    const response = await api.patch<Snack>(`/snacks/${id}`, snackData);
    return response.data;
  },

  deleteSnack: async (id: string) => {
    await api.delete(`/snacks/${id}`);
  },
};