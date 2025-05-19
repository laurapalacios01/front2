import api from './api';

export interface Streak {
  id: string;
  name: string;
  description: string;
  duration: number;
  reward: number;
  usersActive: number;
  usersCompleted: number;
  icon: string;
  color: string;
  status: 'active' | 'inactive';
}

export const streakService = {
  getStreaks: async () => {
    const response = await api.get<Streak[]>('/streaks');
    return response.data;
  },

  getStreakById: async (id: string) => {
    const response = await api.get<Streak>(`/streaks/${id}`);
    return response.data;
  },

  createStreak: async (streakData: Partial<Streak>) => {
    const response = await api.post<Streak>('/streaks', streakData);
    return response.data;
  },

  updateStreak: async (id: string, streakData: Partial<Streak>) => {
    const response = await api.put<Streak>(`/streaks/${id}`, streakData);
    return response.data;
  },

  deleteStreak: async (id: string) => {
    await api.delete(`/streaks/${id}`);
  },
};