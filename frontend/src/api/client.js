const API_BASE = import.meta.env.VITE_API_URL || '';

function getToken() {
  return localStorage.getItem('seftech_admin_token') || '';
}

export async function apiRequest(path, options = {}) {
  const { method = 'GET', body, isFormData = false, auth = false } = options;
  const headers = {};

  if (!isFormData && body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (auth) {
    const token = getToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    credentials: 'include',
    body: body === undefined ? undefined : isFormData ? body : JSON.stringify(body),
  });

  const contentType = res.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const payload = isJson ? await res.json() : await res.text();

  if (!res.ok) {
    const message =
      typeof payload === 'object' && payload?.error
        ? payload.error
        : `Request failed (${res.status})`;
    const err = new Error(message);
    err.status = res.status;
    err.details = payload?.details;
    throw err;
  }

  if (!isJson) {
    throw new Error('Backend API is not connected on this deployment.');
  }

  return payload;
}
