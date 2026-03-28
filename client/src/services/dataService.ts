import api from './api';
import { CONFIG } from '../config';

export const DataService = {
  // Auth
  login: (credentials: any, signal?: AbortSignal) => api.post(`${CONFIG.ENDPOINTS.AUTH}/login`, credentials, { signal }),
  register: (user: any, signal?: AbortSignal) => api.post(`${CONFIG.ENDPOINTS.AUTH}/register`, user, { signal }),
  forgotPassword: (email: string, signal?: AbortSignal) => api.post(`${CONFIG.ENDPOINTS.AUTH}/forgot-password`, { email }, { signal }),
  resetPassword: (token: string, data: any, signal?: AbortSignal) => api.post(`${CONFIG.ENDPOINTS.AUTH}/reset-password/${token}`, data, { signal }),

  // Flags
  getFlags: (projectId?: string | null, signal?: AbortSignal) =>
    api.get(`${CONFIG.ENDPOINTS.FLAGS}${projectId ? `?projectId=${projectId}` : ''}`, { signal }),
  createFlag: (flag: any, signal?: AbortSignal) => api.post(CONFIG.ENDPOINTS.FLAGS, flag, { signal }),
  updateFlag: (id: string, flag: any, signal?: AbortSignal) => api.put(`${CONFIG.ENDPOINTS.FLAGS}/${id}`, flag, { signal }),
  toggleFlag: (id: string, signal?: AbortSignal) => api.patch(`${CONFIG.ENDPOINTS.FLAGS}/${id}/toggle`, {}, { signal }),
  evaluateFlag: (data: any, signal?: AbortSignal) => api.post(`${CONFIG.ENDPOINTS.FLAGS}/evaluate`, data, { signal }),
  deleteFlag: (id: string, signal?: AbortSignal) => api.delete(`${CONFIG.ENDPOINTS.FLAGS}/${id}`, { signal }),

  // Analytics
  trackEvent: (event: any, signal?: AbortSignal) => api.post(`${CONFIG.ENDPOINTS.ANALYTICS}/track`, event, { signal }),
  getHeatmap: (page: string, projectId?: string | null, signal?: AbortSignal) =>
    api.get(`${CONFIG.ENDPOINTS.ANALYTICS}/heatmap?page=${page}${projectId ? `&projectId=${projectId}` : ''}`, { signal }),
  getJourneys: (projectId?: string | null, signal?: AbortSignal) =>
    api.get(`${CONFIG.ENDPOINTS.ANALYTICS}/session/all${projectId ? `?projectId=${projectId}` : ''}`, { signal }),
  getDashboardStats: (projectId?: string | null, signal?: AbortSignal) =>
    api.get(`${CONFIG.ENDPOINTS.ANALYTICS}/stats${projectId ? `?projectId=${projectId}` : ''}`, { signal }),
  getRecentActivity: (projectId?: string | null, signal?: AbortSignal) =>
    api.get(`${CONFIG.ENDPOINTS.ANALYTICS}/activity${projectId ? `?projectId=${projectId}` : ''}`, { signal }),

  // AI
  getAIInsights: (signal?: AbortSignal) => api.get(`${CONFIG.ENDPOINTS.AI}/insights`, { signal }),
  suggestVariants: (flagKey: string, signal?: AbortSignal) => api.post(`${CONFIG.ENDPOINTS.AI}/suggest-variants`, { flagKey }, { signal }),
  generateReport: (expId: string, signal?: AbortSignal) => api.get(`${CONFIG.ENDPOINTS.EXPERIMENTS}/${expId}/report`, { signal }),

  // Projects
  getProjects: (signal?: AbortSignal) => api.get(CONFIG.ENDPOINTS.PROJECTS, { signal }),
  createProject: async (projectData: any, signal?: AbortSignal) => {
    const response = await api.post(CONFIG.ENDPOINTS.PROJECTS, projectData, { signal });
    return response.data;
  },

  updateProject: async (projectId: string, projectData: any, signal?: AbortSignal) => {
    const response = await api.put(`${CONFIG.ENDPOINTS.PROJECTS}/${projectId}`, projectData, { signal });
    return response.data;
  },

  rotateApiKey: async (projectId: string, signal?: AbortSignal) => {
    const response = await api.post(`${CONFIG.ENDPOINTS.PROJECTS}/${projectId}/rotate-key`, {}, { signal });
    return response.data;
  },

  // User
  updateProfile: async (userData: any, signal?: AbortSignal) => {
    const response = await api.put(`${CONFIG.ENDPOINTS.AUTH}/profile`, userData, { signal });
    return response.data;
  },

  // Billing
  createOrder: (data: { amount: number }, signal?: AbortSignal) => api.post(`${CONFIG.ENDPOINTS.BILLING}/create-order`, data, { signal }),
  verifyPayment: (data: any, signal?: AbortSignal) => api.post(`${CONFIG.ENDPOINTS.BILLING}/verify`, data, { signal }).then(res => res.data),

  // Notifications
  getNotifications: (signal?: AbortSignal) => api.get(CONFIG.ENDPOINTS.NOTIFICATIONS, { signal }),
  markNotificationRead: (id: string, signal?: AbortSignal) => api.put(`${CONFIG.ENDPOINTS.NOTIFICATIONS}/${id}/read`, {}, { signal }),


  // Monitoring
  getMonitors: (projectId: string, signal?: AbortSignal) => api.get(`${CONFIG.ENDPOINTS.MONITORING}/${projectId}`, { signal }),
  createMonitor: (monitorData: any, signal?: AbortSignal) => api.post(CONFIG.ENDPOINTS.MONITORING, monitorData, { signal }),
  getMonitorLogs: (monitorId: string, signal?: AbortSignal) => api.get(`${CONFIG.ENDPOINTS.MONITORING}/logs/${monitorId}`, { signal }),
  updateMonitor: (id: string, data: any, signal?: AbortSignal) => api.put(`${CONFIG.ENDPOINTS.MONITORING}/${id}`, data, { signal }),
  updateMonitorStatus: (id: string, data: any, signal?: AbortSignal) => api.put(`${CONFIG.ENDPOINTS.MONITORING}/${id}/status`, data, { signal }),
  async deleteMonitor(id: string) {
    return api.delete(`${CONFIG.ENDPOINTS.MONITORING}/${id}`);
  },

  async triggerMonitorCheck(id: string) {
    return api.post(`${CONFIG.ENDPOINTS.MONITORING}/${id}/check`);
  },

  getGlobalLogs: (projectId: string, signal?: AbortSignal) => api.get(`${CONFIG.ENDPOINTS.MONITORING}/logs/global/${projectId}`, { signal }),
};
