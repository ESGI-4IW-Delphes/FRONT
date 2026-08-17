import { ref } from 'vue'

export function useApi() {
  const loading = ref(false)
  const error = ref(null)

  const get = async (endpoint) => {
    loading.value = true
    error.value = null
    try {
      // Faux data, insérer ici api de felix + tard
      await new Promise(resolve => setTimeout(resolve, 300))
      return { success: true }
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  const post = async (endpoint, data) => {
    loading.value = true
    error.value = null
    try {
      await new Promise(resolve => setTimeout(resolve, 300))
      return { success: true, data }
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    get,
    post
  }
}