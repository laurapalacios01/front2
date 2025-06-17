import api from './api';

export interface DailyMetric {
  id: string;
  fecha: string;
  snacks_completados: number;
  total_users: number;
  impacto_corto_plazo: number;
  impacto_largo_plazo: number;
}

export interface MetricsResponse {
  days: number;
  metrics: DailyMetric[];
}

export const metricsService = {
  calculateDailyMetrics: async () => {
    const response = await api.post('/metrics/daily');
    return response.data;
  },

  getLastDaysMetrics: async (days: number) => {
    const response = await api.get<MetricsResponse>(`/metrics/last/${days}`);
    return response.data;
  },
};