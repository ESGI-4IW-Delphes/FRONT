<template>
  <button
    :class="[
      'btn rounded-xl',
      variant === 'primary' ? 'btn-primary' : '',
      variant === 'outline' ? 'btn-outline' : '',
      variant === 'ghost' ? 'btn-ghost' : '',
      variant === 'danger' ? 'btn-error' : '',
      variant === 'success' ? 'btn-success' : '',
      size === 'sm' ? 'btn-sm' : '',
      fullWidth ? 'w-full' : ''
    ]"
    :disabled="loading"
    @click="$emit('click')"
  >
    <span v-if="loading" class="loading loading-spinner loading-sm"></span>
    <slot />
  </button>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary'
  },
  size: {
    type: String,
    default: 'md'
  },
  fullWidth: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click'])
</script>