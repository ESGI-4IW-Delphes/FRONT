import { ref } from 'vue'

export function useLoader(fetcher, initial = null) {
  const data = ref(initial)
  const loading = ref(false)
  const error = ref('')

  const load = async () => {
    loading.value = true
    error.value = ''
    try {
      data.value = await fetcher()
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  return { data, loading, error, load }
}
