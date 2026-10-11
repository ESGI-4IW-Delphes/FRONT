<template>
  <div class="min-h-screen bg-base-200 flex flex-col items-center justify-center">
    <h1 class="text-4xl font-semibold mb-2 text-primary">Kairos</h1>
    <p class="text-sm text-base-content/60 mb-8">Vos demandes de projet, au bon moment.</p>

    <div class="bg-base-100 rounded-2xl p-8 w-full max-w-sm border border-base-300">
      <div class="flex flex-col gap-5">
        <AppInput
          label="Adresse e-mail"
          placeholder="vous@entreprise.com"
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
        <AppButton :fullWidth="true" @click="handleLogin">Se connecter</AppButton>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import AppInput from '../../components/ui/AppInput.vue'
import AppButton from '../../components/ui/AppButton.vue'
import { useAuth } from '../../composables/useAuth'

const { login } = useAuth()

const form = reactive({
  email: '',
  password: ''
})

const errors = reactive({
  email: '',
  password: ''
})

const handleLogin = async () => {
  errors.email = ''
  errors.password = ''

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
  if (form.password.length < 6) {
    errors.password = 'Le mot de passe doit faire au moins 6 caractères'
    return
  }

  await login(form.email, form.password)
}
</script>