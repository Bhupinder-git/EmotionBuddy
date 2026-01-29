// API Configuration
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// API Endpoints
export const API_ENDPOINTS = {
  JOURNALS: `${API_URL}/api/journals`,
  JOURNAL: `${API_URL}/api/journal`,
  ANALYZE: `${API_URL}/api/analyze`,
  EMOTIONS: `${API_URL}/api/emotions`,
  BURNOUT: `${API_URL}/api/burnout`,
};
