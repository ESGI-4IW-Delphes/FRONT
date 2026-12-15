<template>
  <div class="min-h-screen bg-base-200 flex flex-col items-center justify-center">
    <LoginBackground />
    <h1 class="text-4xl font-semibold mb-2 text-primary relative z-10">Kairos</h1>
    <p class="text-sm text-base-content/60 mb-8 relative z-10">Bienvenue ! Choisissez votre mot de passe.</p>

    <div class="bg-base-100/80 backdrop-blur rounded-2xl p-8 w-full max-w-sm border border-base-300 relative z-10">
      <div v-if="done" class="flex flex-col gap-4 text-center">
        <p class="text-sm">Votre compte est activé.</p>
        <AppButton :fullWidth="true" @click="$router.push('/login')">Se connecter</AppButton>
      </div>
      <div v-else class="flex flex-col gap-5">
        <AppInput
          label="Mot de passe"
          type="password"
          :required="true"
          :error="errors.password"
          v-model="form.password"
        />
        <AppInput
          label="Confirmer le mot de passe"
          type="password"
          :required="true"
          :error="errors.confirm"
          v-model="form.confirm"
        />
        <p v-if="serverError" class="text-sm text-error">{{ serverError }}</p>
        <AppButton :fullWidth="true" :loading="loading" @click="submit">Activer mon compte</AppButton>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRoute } from 'vue-router'
import LoginBackground from '../../components/ui/LoginBackground.vue'
import AppInput from '../../components/ui/AppInput.vue'
import AppButton from '../../components/ui/AppButton.vue'
import { request } from '../../services/api'

const route = useRoute()

const form = reactive({ password: '', confirm: '' })
const errors = reactive({ password: '', confirm: '' })
const serverError = ref('')
const loading = ref(false)
const done = ref(false)

const submit = async () => {
  errors.password = ''
  errors.confirm = ''
  serverError.value = ''

  if (form.password.length < 8) {
    errors.password = 'Le mot de passe doit faire au moins 8 caractères'
    return
  }
  if (form.password !== form.confirm) {
    errors.confirm = 'Les deux mots de passe ne correspondent pas'
    return
  }

  loading.value = true
  try {
    await request('/auth/accept-invite', {
      method: 'POST',
      body: { token: route.params.token, password: form.password },
    })
    done.value = true
  } catch (err) {
    serverError.value = err.message
  } finally {
    loading.value = false
  }
}
</script>