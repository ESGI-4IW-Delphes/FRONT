<template>
  <div class="min-h-screen bg-base-200 flex flex-col items-center justify-center">
    <LoginBackground />

    <div class="relative z-10 flex w-full flex-col items-center px-4">
      <h1 class="text-4xl font-semibold mb-2 text-primary">Kairos</h1>
      <p class="text-sm text-base-content/60 mb-8">Vos demandes de projet, au bon moment.</p>

      <div class="bg-base-100/80 backdrop-blur rounded-2xl p-8 w-full max-w-sm border border-base-300">
        <div class="flex flex-col gap-5">
          <AppInput
            label="Adresse e-mail"
            placeholder="kairos@entreprise.com"
            type="email"
            :required="true"
            :error="errors.email"
            v-model="form.email"
          />
          <AppInput
            label="Mot de passe"
            placeholder="••••••••"
            type="password"
            :required="true"
            :error="errors.password"
            v-model="form.password"
          />
          <p v-if="loginError" class="text-sm text-error" role="alert">{{ loginError }}</p>
          <AppButton :fullWidth="true" :loading="loading" @click="handleLogin">Se connecter</AppButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppInput from '../../components/ui/AppInput.vue'
import AppButton from '../../components/ui/AppButton.vue'
import { useAuth } from '../../composables/useAuth'
import LoginBackground from '../../components/ui/LoginBackground.vue'

const { login } = useAuth()
const route = useRoute()
const loginError = ref(typeof route.query.error === 'string' ? route.query.error : '')
const loading = ref(false)

const form = reactive({
  email: '',
  password: ''
})

const errors = reactive({
  email: '',
  password: ''
})

const handleLogin = async () => {
  if (loading.value) return
  errors.email = ''
  errors.password = ''
  loginError.value = ''

  if (!form.email) {
    errors.email = "L'adresse e-mail est obligatoire"
    return
  }
  if (!form.email.includes('@')) {
    errors.email = 'Adresse e-mail invalide'
    return
  }
  if (!form.password) {
    errors.password = 'Le mot de passe est obligatoire'
    return
  }
  loading.value = true
  try {
    await login(form.email, form.password)
  } catch (err) {
    errors.password = err.status === 401 ? 'E-mail ou mot de passe incorrect' : err.message
  } finally {
    loading.value = false
  }
}
</script>