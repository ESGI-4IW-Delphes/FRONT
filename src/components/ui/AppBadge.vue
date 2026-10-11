<template>
  <span :class="['badge', color]">
    <slot />
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'info'
  }
})

const colors = {
  open: 'badge-soft badge-success',
  approved: 'badge-soft badge-success',
  closed: 'badge-soft badge-warning',
  pending: 'badge-soft badge-warning',
  rejected: 'badge-soft badge-error',
  done: 'badge-ghost',
  ouverture: 'badge-soft badge-success',
  fermeture: 'badge-soft badge-warning',
  cloture: 'badge-ghost',
  info: 'badge-soft badge-info'
}

const color = computed(() => colors[props.variant] || 'badge-soft badge-info')
</script>