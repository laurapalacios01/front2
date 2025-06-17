import api from './api';

export interface Snack {
  id: string;
  name: string;
  description: string;
  difficulty: string;
  icon: string | null;
  duration_min: number;
  area: string;
  avg_rating: number;
  is_active: boolean;
}

export const snackService = {
  getSnacks: async () => {
    const response = await api.get<Snack[]>('/snacks/');
    // Filter to only show active snacks (soft delete implementation)
    return response.data.filter(snack => snack.is_active);
  },

  getSnackById: async (id: string) => {
    const response = await api.get<Snack>(`/snacks/${id}`);
    return response.data;
  },

  createSnack: async (snackData: FormData) => {
    const response = await api.post<Snack>('/snacks/', snackData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  updateSnack: async (id: string, snackData: FormData) => {
    const response = await api.patch<Snack>(`/snacks/${id}`, snackData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  deleteSnack: async (id: string) => {
    await api.delete(`/snacks/${id}`);
  },
};