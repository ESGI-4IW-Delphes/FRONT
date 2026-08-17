import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

export function useAuth() {
  const authStore = useAuthStore()
  const router = useRouter()

  const login = async (email, password) => {
    const success = authStore.login(email, password)
    if (success) {
      router.push('/dashboard')
    }
    return success
  }

  const logout = () => {
    authStore.logout()
    router.push('/login')
  }

  return {
    user: authStore.user,
    isAuthenticated: authStore.isAuthenticated,
    login,
    logout
  }
}