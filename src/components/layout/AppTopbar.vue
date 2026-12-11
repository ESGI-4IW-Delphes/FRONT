<template>
  <div class="sticky top-0 z-30 bg-base-100 border-b border-base-300 px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
    <div class="flex items-center gap-3 min-w-0">
      <button
        class="btn btn-ghost btn-sm btn-square lg:hidden"
        aria-label="Ouvrir le menu"
        @click="$emit('menu')"
      >☰</button>
      <span class="text-sm font-medium truncate">{{ title }}</span>
    </div>
    <div class="flex items-center gap-3">
      <div class="hidden md:flex items-center gap-2 bg-base-200 rounded-lg px-3 py-1.5">
        <span class="text-base-content/40 text-sm">🔍</span>
        <input
          type="text"
          placeholder="Rechercher…"
          class="bg-transparent text-sm outline-none w-40"
          v-model="search"
        />
      </div>
      <div class="relative hidden sm:block">
        <button class="text-base-content/40 hover:text-base-content text-lg">🔔</button>
        <span class="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-error"></span>
      </div>
      <div class="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-xs font-semibold bg-primary text-primary-content">
        {{ initials }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  userName: {
    type: String,
    default: 'Sophie Martin'
  }
})

defineEmits(['menu'])

const search = ref('')

const initials = computed(() =>
  props.userName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
)
</script>