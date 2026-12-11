<template>
  <div class="min-h-screen bg-base-200 flex">
    <AppSidebar :links="menu" :user="user" @logout="logout" />
    <main class="flex-1 flex flex-col bg-base-100">
      <AppTopbar :title="title" :userName="user.name" />
      <div class="flex-1 p-8">
        <slot />
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import AppSidebar from './AppSidebar.vue'
import AppTopbar from './AppTopbar.vue'
import { useAuth } from '../../composables/useAuth'
import { employeeLinks, linksByRole } from '../../config/navigation'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  links: {
    type: Array,
    default: null
  }
})

const { user, role, logout } = useAuth()

const menu = computed(() => props.links ?? linksByRole[role.value] ?? employeeLinks)
</script>
