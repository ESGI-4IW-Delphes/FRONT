<template>
  <AppCard>
    <p class="text-xl sm:text-2xl lg:text-3xl font-medium">{{ value }}</p>
    <p class="text-sm text-base-content/50 mt-1">{{ label }}</p>
  </AppCard>
</template>

<script setup>
import AppCard from './AppCard.vue'

defineProps({
  value: {
    type: [String, Number],
    required: true
  },
  label: {
    type: String,
    required: true
  }
})
</script>
