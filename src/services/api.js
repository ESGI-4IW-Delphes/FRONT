const API_URL = import.meta.env.VITE_API_URL ?? ''

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

export async function request(path, { method = 'GET', body, token } = {}) {
  const jsonBody = body !== undefined ? JSON.stringify(body) : undefined
  let response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: jsonBody,
    })
  } catch {
    throw new ApiError('Impossible de joindre le serveur', 0)
  }

  if (response.status === 204) return null

  let data
  try {
    data = await response.json()
  } catch {
    throw new ApiError(response.ok ? 'Réponse serveur invalide' : 'Erreur serveur', response.status)
  }
  if (!response.ok) {
    throw new ApiError(data?.error ?? 'Erreur serveur', response.status)
  }
  return data
}
