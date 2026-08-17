<template>
  <div class="min-h-screen bg-base-200 flex">
    <AppSidebar :links="links" :user="commissionUser" @logout="logout" />
    <main class="flex-1 flex flex-col">
      <AppTopbar title="Review Queue" :userName="commissionUser.name" />
      <div class="flex-1 flex items-center justify-center">
        <div class="text-center">
          <div class="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style="background: #d1fae5">
            <span class="text-2xl">✓</span>
          </div>
          <h1 class="text-xl font-medium mb-2">Dossier approved</h1>
          <p class="text-sm text-base-content/50 mb-8">Your decision has been recorded. The employee will be notified shortly.</p>
          <AppButton @click="$router.push('/commission/dossiers')">Back to dossiers</AppButton>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import AppSidebar from '../../components/layout/AppSidebar.vue'
import AppTopbar from '../../components/layout/AppTopbar.vue'
import AppButton from '../../components/ui/AppButton.vue'
import { useAuth } from '../../composables/useAuth'

const { logout } = useAuth()

const commissionUser = {
  name: 'Marie Leclerc',
  role: 'Commission Member'
}

const links = [
  { to: '/commission', label: 'Review Queue' },
  { to: '/commission/dossiers', label: 'All Dossiers' },
]
</script>