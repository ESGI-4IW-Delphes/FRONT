<template>
  <div class="drawer lg:drawer-open min-h-screen bg-base-200">
    <input id="kairos-drawer" v-model="open" type="checkbox" class="drawer-toggle" />

    <div class="drawer-content flex flex-col bg-base-100 min-w-0">
      <AppTopbar :title="title" :userName="user.name" @menu="open = true" />
      <div class="flex-1 p-4 sm:p-6 lg:p-8">
        <slot />
      </div>
    </div>

    <div class="drawer-side z-40">
      <label for="kairos-drawer" aria-label="Fermer le menu" class="drawer-overlay"></label>
      <AppSidebar :links="menu" :user="user" @logout="logout" />
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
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

const open = ref(false)
const route = useRoute()
watch(() => route.path, () => {
  open.value = false
})
</script>
