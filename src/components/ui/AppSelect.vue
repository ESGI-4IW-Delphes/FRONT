<template>
  <div class="flex flex-col gap-1">
    <label v-if="label" class="text-sm font-medium">
      {{ label }} <span v-if="required" class="text-error">*</span>
    </label>
    <select
      class="select w-full bg-base-200 border border-base-300"
      :class="{ 'border-error': error }"
      v-model="model"
    >
      <option value="">{{ placeholder }}</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <p v-if="error" class="text-xs text-error">{{ error }}</p>
  </div>
</template>

<script setup>
const model = defineModel()

defineProps({
  label: String,
  placeholder: {
    type: String,
    default: 'Choisir…'
  },
  options: {
    type: Array,
    default: () => []
  },
  required: {
    type: Boolean,
    default: false
  },
  error: String
})
</script>
