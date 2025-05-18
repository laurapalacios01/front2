import api from './api';

export interface Activity {
  id: string;
  name: string;
  category: string;
  description: string;
  createdAt: string;
  completions: number;
  vitsReward: number;
  status: 'active' | 'inactive';
}

export const activityService = {
  getActivities: async () => {
    const response = await api.get<Activity[]>('/activities');
    return response.data;
  },

  getActivityById: async (id: string) => {
    const response = await api.get<Activity>(`/activities/${id}`);
    return response.data;
  },

  createActivity: async (activityData: Partial<Activity>) => {
    const response = await api.post<Activity>('/activities', activityData);
    return response.data;
  },

  updateActivity: async (id: string, activityData: Partial<Activity>) => {
    const response = await api.put<Activity>(`/activities/${id}`, activityData);
    return response.data;
  },

  deleteActivity: async (id: string) => {
    await api.delete(`/activities/${id}`);
  },
};