<template>
  <div class="min-h-screen bg-base-200 flex flex-col items-center justify-center">
    <h1 class="text-4xl font-medium mb-8" style="color: #6495ed">Delphes</h1>

    <div class="bg-base-100 rounded-2xl p-8 w-full max-w-sm border border-base-200">
      <div class="flex flex-col gap-5">
        <AppInput
          label="Email address"
          placeholder="you@company.com"
          type="email"
          :required="true"
          :error="errors.email"
          v-model="form.email"
        />
        <AppInput
          label="Password"
          placeholder="••••••••"
          type="password"
          :required="true"
          :error="errors.password"
          v-model="form.password"
        />
        <AppButton :fullWidth="true" @click="handleLogin">Sign in</AppButton>
        <p class="text-center text-xs text-base-content/40">Two-factor authentication available</p>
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
    errors.email = 'Email is required'
    return
  }
  if (!form.email.includes('@')) {
    errors.email = 'Invalid email address'
    return
  }
  if (!form.password) {
    errors.password = 'Password is required'
    return
  }
  if (form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
    return
  }

  await login(form.email, form.password)
}
</script>