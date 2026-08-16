const API_BASE = '/api'

export function getStoredToken() {
  return localStorage.getItem('tio-cheto-token')
}

export function setAuthToken(token) {
  if (!token) {
    localStorage.removeItem('tio-cheto-token')
    return
  }
  localStorage.setItem('tio-cheto-token', token)
}

export async function apiRequest(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  const token = getStoredToken()

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    body: options.body && typeof options.body !== 'string' ? JSON.stringify(options.body) : options.body,
  })

  const payload = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(payload.message || 'Error en la petición')
  }

  return payload
}
