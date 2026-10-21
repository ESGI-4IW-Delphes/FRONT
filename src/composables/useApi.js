import { request } from '../services/api'
import { useAuthStore } from '../stores/auth'
import router from '../router'

export function useApi() {
  const auth = useAuthStore()

  const call = async (path, options = {}) => {
    try {
      return await request(path, { ...options, token: auth.token })
    } catch (err) {
      if (err.status === 401) {
        auth.logout()
        router.push('/login')
      }
      throw err
    }
  }

  return {
    get: (path) => call(path),
    post: (path, body) => call(path, { method: 'POST', body }),
    patch: (path, body) => call(path, { method: 'PATCH', body }),
  }
}
