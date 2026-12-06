export const API_BASE = import.meta.env.VITE_API_URL || '/api';
export const ARE_BACKEND = Boolean(import.meta.env.VITE_API_URL);

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const message = await response.text().catch(() => response.statusText);
    throw new Error(message || `Eroare HTTP ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function getPolite() {
  return request('/polite/list');
}

export function createPolita(polita) {
  return request('/polite', {
    method: 'POST',
    body: JSON.stringify(polita),
  });
}

export function updatePolita(id, polita) {
  return request(`/polite/${id}`, {
    method: 'PUT',
    body: JSON.stringify(polita),
  });
}

export function deletePolita(id) {
  return request(`/polite/${id}`, {
    method: 'DELETE',
  });
}

export function getNomenclator(endpoint) {
  return request(endpoint);
}
