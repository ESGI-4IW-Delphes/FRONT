<template>
  <div class="min-h-screen bg-base-200 flex">
    <AppSidebar :links="links" :user="user" @logout="logout" />
    <main class="flex-1 flex flex-col bg-base-100">
      <AppTopbar :title="title" :userName="user.name" />
      <div class="flex-1 p-8">
        <slot />
      </div>
    </main>
  </div>
</template>

<script setup>
import AppSidebar from './AppSidebar.vue'
import AppTopbar from './AppTopbar.vue'
import { useAuth } from '../../composables/useAuth'
import { employeeLinks } from '../../config/navigation'

defineProps({
  title: {
    type: String,
    required: true
  },
  links: {
    type: Array,
    default: () => employeeLinks
  }
})

const { user, logout } = useAuth()
</script>
