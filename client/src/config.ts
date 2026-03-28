const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Simple config without self-references to avoid initialization errors
export const CONFIG = {
  APP_NAME: import.meta.env.VITE_APP_NAME || 'Aspirarise Pulse',
  VERSION: '1.0.1', // Bumped version
  ENV: import.meta.env.MODE,
  THEME: {
    ACCENT_COLOR: '#f59e0b',
  },
  API_BASE_URL: API_BASE_URL,
  ENDPOINTS: {
    FLAGS: '/flags',
    ANALYTICS: '/analytics',
    EXPERIMENTS: '/experiments',
    AI: '/ai',
    AUTH: '/auth',
    PROJECTS: '/projects',
    BILLING: '/billing',
    MONITORING: '/monitoring',
    LOGS: '/analytics/logs',

    NOTIFICATIONS: '/notifications',
  }
};
