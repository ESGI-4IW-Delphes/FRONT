<template>
  <div v-if="loading" class="flex justify-center p-8">
    <span class="loading loading-spinner"></span>
  </div>
  <div v-else-if="error" role="alert" class="alert alert-error alert-soft">{{ error }}</div>
  <slot v-else />
</template>

<script setup>
defineProps({
  loading: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: ''
  }
})
</script>
