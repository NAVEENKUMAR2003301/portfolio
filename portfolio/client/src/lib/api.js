const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export const api = {
  getProjects: () => request('/projects'),
  getProfile: () => request('/profile'),
  getWeather: (lat, lon) => request(`/weather?lat=${lat}&lon=${lon}`),

  // admin
  createProject: (data, token) =>
    request('/projects', {
      method: 'POST',
      headers: { 'x-admin-token': token },
      body: JSON.stringify(data),
    }),
  updateProject: (id, data, token) =>
    request(`/projects/${id}`, {
      method: 'PUT',
      headers: { 'x-admin-token': token },
      body: JSON.stringify(data),
    }),
  deleteProject: (id, token) =>
    request(`/projects/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-token': token },
    }),
};