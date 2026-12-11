<template>
  <div class="modal" :class="{ 'modal-open': model }" @click.self="model = false">
    <div class="modal-box bg-base-100 border border-base-300">
      <h3 class="font-medium text-lg mb-2"><slot name="title" /></h3>
      <div class="text-sm text-base-content/70"><slot /></div>
      <div class="modal-action"><slot name="actions" /></div>
    </div>
  </div>
</template>

<script setup>
const model = defineModel({ type: Boolean, default: false })
</script>
