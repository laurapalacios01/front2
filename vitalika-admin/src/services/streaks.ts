import api from './api';

export interface Streak {
  id: string;
  name: string;
  description: string;
  vits: number;
  duration_min: number;
  icon: string | null;
}

export const streakService = {
  getStreaks: async () => {
    const response = await api.get<Streak[]>('/streaks/');
    return response.data;
  },

  getStreakById: async (id: string) => {
    const response = await api.get<Streak>(`/streaks/${id}`);
    return response.data;
  },

  createStreak: async (streakData: FormData) => {
    const response = await api.post<Streak>('/streaks/', streakData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  updateStreak: async (id: string, streakData: FormData) => {
    const response = await api.patch<Streak>(`/streaks/${id}`, streakData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  deleteStreak: async (id: string) => {
    await api.delete(`/streaks/${id}`);
  },
};