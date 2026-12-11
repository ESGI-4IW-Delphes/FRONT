<template>
  <div class="flex items-center gap-2">
    <template v-for="(step, i) in steps" :key="i">
      <div class="flex items-center gap-2">
        <div
          class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold"
          :class="current >= i ? 'bg-primary text-primary-content' : 'bg-base-300 text-base-content/40'"
        >{{ i + 1 }}</div>
        <span
          class="text-sm"
          :class="current === i ? 'text-primary font-medium' : 'text-base-content/40'"
        >{{ step }}</span>
      </div>
      <div v-if="i < steps.length - 1" class="flex-1 h-px bg-base-300"></div>
    </template>
  </div>
</template>

<script setup>
defineProps({
  steps: {
    type: Array,
    required: true
  },
  current: {
    type: Number,
    default: 0
  }
})
</script>
