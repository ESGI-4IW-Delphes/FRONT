<template>
  <aside
    class="w-56 flex flex-col border-r border-base-300"
    :style="dark ? 'background: #141E2F' : 'background: white'"
  >
    <div
      class="px-4 h-[53px] flex items-center border-b"
      :class="dark ? 'border-white/10' : 'border-base-300'"
    >
      <span class="text-xl font-medium" style="color: #6495ed">Delphes</span>
    </div>

    <nav class="flex-1 p-3 flex flex-col gap-1">
      <router-link
        v-for="item in links"
        :key="item.to"
        :to="item.to"
        class="flex items-center gap-3 p-2 rounded-lg text-sm transition-colors"
        :class="dark ? 'text-white/50 hover:bg-white/10' : 'hover:bg-base-200'"
        :style="isActive(item.to)
          ? dark
            ? 'background: rgba(255,255,255,0.1); color: white; font-weight: 500'
            : 'background: #eef2ff; color: #6495ed; font-weight: 500'
          : !dark
            ? 'color: #6b7280'
            : ''"
      >
        {{ item.label }}
      </router-link>
    </nav>

    <div
      class="p-4 border-t flex items-center gap-3"
      :class="dark ? 'border-white/10' : 'border-base-300'"
    >
      <div
        class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium text-white"
        style="background: #6495ed"
      >
        {{ initials }}
      </div>
      <div class="flex-1">
        <p class="text-sm font-medium" :class="dark ? 'text-white' : ''">{{ user.name }}</p>
        <p class="text-xs" :class="dark ? 'text-white/40' : 'text-base-content/50'">{{ user.role }}</p>
      </div>
      <button
        class="text-sm"
        :class="dark ? 'text-white/30 hover:text-white/60' : 'text-base-content/30 hover:text-base-content/60'"
        @click="$emit('logout')"
      >→</button>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps({
  links: {
    type: Array,
    required: true
  },
  user: {
    type: Object,
    required: true
  },
  dark: {
    type: Boolean,
    default: false
  }
})

defineEmits(['logout'])

const route = useRoute()

const isActive = (to) => route.path === to

const initials = computed(() =>
  props.user.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
)
</script>