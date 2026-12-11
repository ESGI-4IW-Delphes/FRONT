<template>
  <aside class="w-56 min-h-full flex flex-col bg-base-200 border-r border-base-300">
    <div class="px-4 h-[53px] flex items-center border-b border-base-300">
      <span class="text-xl font-semibold text-primary">Kairos</span>
    </div>

    <nav class="flex-1 p-3 flex flex-col gap-1">
      <router-link
        v-for="item in links"
        :key="item.to"
        :to="item.to"
        class="flex items-center gap-3 p-2 rounded-lg text-sm transition-colors"
        :class="isActive(item.to)
          ? 'bg-primary/15 text-primary font-medium'
          : 'text-base-content/60 hover:bg-base-300 hover:text-base-content'"
      >
        {{ item.label }}
      </router-link>
    </nav>

    <div class="p-4 border-t border-base-300 flex items-center gap-3">
      <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold bg-primary text-primary-content">
        {{ initials }}
      </div>
      <div class="flex-1">
        <p class="text-sm font-medium">{{ user.name }}</p>
        <p class="text-xs text-base-content/50">{{ user.role }}</p>
      </div>
      <button
        class="text-sm text-base-content/40 hover:text-base-content"
        title="Se déconnecter"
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