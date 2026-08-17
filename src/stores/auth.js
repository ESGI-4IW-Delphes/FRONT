import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref({
    name: 'Sophie Martin',
    role: 'Employee',
    email: 'sophie.martin@company.com',
    initials: 'SM'
  })

  const isAuthenticated = ref(false)

  const isAdmin = computed(() => user.value.role === 'Super Admin')
  const isCommission = computed(() => user.value.role === 'Commission Member')
  const isEmployee = computed(() => user.value.role === 'Employee')

  const login = (email, password) => {
    // Faux login et faudra brancher l'api de felix + tard
    if (email && password) {
      isAuthenticated.value = true
      return true
    }
    return false
  }

  const logout = () => {
    isAuthenticated.value = false
  }

  return {
    user,
    isAuthenticated,
    isAdmin,
    isCommission,
    isEmployee,
    login,
    logout
  }
})