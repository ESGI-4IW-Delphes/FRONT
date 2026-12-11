<template>
  <div
    class="rounded-full flex items-center justify-center font-semibold bg-primary/20 text-primary shrink-0"
    :class="size === 'lg' ? 'w-10 h-10 text-sm' : 'w-8 h-8 text-xs'"
  >
    {{ initials }}
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: {
    type: String,
    required: true
  },
  size: {
    type: String,
    default: 'md'
  }
})

const initials = computed(() =>
  props.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
)
</script>
