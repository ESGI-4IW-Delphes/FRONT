import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { request } from '../services/api'

const TOKEN_KEY = 'kairos_token'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem(TOKEN_KEY))
  const user = ref(null)

  const isAuthenticated = computed(() => !!token.value)
  const role = computed(() => user.value?.role ?? null)
  const fullName = computed(() =>
    user.value ? `${user.value.first_name} ${user.value.last_name}` : ''
  )

  const fetchUser = async () => {
    user.value = await request('/auth/me', { token: token.value })
  }

  const logout = () => {
    token.value = null
    user.value = null
    localStorage.removeItem(TOKEN_KEY)
  }

  const login = async (email, password) => {
    const data = await request('/auth/login', { method: 'POST', body: { email, password } })
    token.value = data.token
    localStorage.setItem(TOKEN_KEY, data.token)
    try {
      await fetchUser()
    } catch (err) {
      logout()
      throw err
    }
  }

  return { token, user, isAuthenticated, role, fullName, login, fetchUser, logout }
})
