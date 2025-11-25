const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const api = {
  getProjects: () => fetch(`${API_BASE}/projects`).then(res => res.json()),
  getProject: (id) => fetch(`${API_BASE}/projects/${id}`).then(res => res.json()),
  submitContact: (data) => 
    fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()),
  trackPageView: (pagePath) =>
    fetch(`${API_BASE}/analytics/page-view`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page_path: pagePath })
    }),
  getSkills: () => fetch(`${API_BASE}/skills`).then(res => res.json()),
  healthCheck: () => fetch(`${API_BASE}/health`).then(res => res.json())
};