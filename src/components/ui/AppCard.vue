<template>
  <div class="bg-base-100 rounded-xl border border-base-300 p-6">
    <p v-if="title" class="text-xs text-base-content/40 font-medium mb-3 uppercase">{{ title }}</p>
    <slot />
  </div>
</template>

<script setup>
defineProps({
  title: String
})
</script>