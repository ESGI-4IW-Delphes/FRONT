import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { roleLabels } from '../config/labels'
import { homeByRole } from '../config/navigation'

export function useAuth() {
  const auth = useAuthStore()
  const router = useRouter()

  const user = computed(() => ({
    name: auth.fullName,
    email: auth.user?.email ?? '',
    role: roleLabels[auth.role] ?? '',
  }))

  const role = computed(() => auth.role)

  const login = async (email, password) => {
    await auth.login(email, password)
    await router.push(homeByRole[auth.role] ?? '/dashboard')
  }

  const logout = () => {
    auth.logout()
    router.push('/login')
  }

  return { user, role, login, logout }
}
