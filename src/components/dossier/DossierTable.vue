<template>
  <div class="overflow-x-auto">
    <table class="w-full">
      <thead>
        <tr class="text-xs text-base-content/40 border-b border-base-300">
          <th class="text-left p-3 sm:p-4 font-medium">EMPLOYÉ</th>
          <th class="text-left p-3 sm:p-4 font-medium hidden md:table-cell">CAMPAGNE</th>
          <th class="text-left p-3 sm:p-4 font-medium">PROJET</th>
          <th class="text-right p-3 sm:p-4 font-medium">BUDGET</th>
          <th class="text-right p-3 sm:p-4 font-medium">STATUT</th>
          <th class="p-4 hidden sm:table-cell"></th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="dossier in dossiers"
          :key="dossier.id"
          class="border-b border-base-300 last:border-0 hover:bg-base-200 cursor-pointer"
          @click="$emit('select', dossier)"
        >
          <td class="p-3 sm:p-4">
            <div class="flex items-center gap-3">
              <AppAvatar :name="authorName(dossier)" />
              <div class="min-w-0">
                <p class="text-sm font-medium">{{ authorName(dossier) }}</p>
                <p class="text-xs text-base-content/50 hidden sm:block">{{ dossier.author_email }}</p>
              </div>
            </div>
          </td>
          <td class="p-3 sm:p-4 text-sm text-base-content/50 hidden md:table-cell">{{ dossier.campaign_name }}</td>
          <td class="p-3 sm:p-4 text-sm font-medium">{{ dossier.title }}</td>
          <td class="p-3 sm:p-4 text-sm text-right font-medium whitespace-nowrap">{{ formatEuro(dossier.budget_requested) }}</td>
          <td class="p-3 sm:p-4 text-right">
            <AppBadge :variant="dossier.status">{{ statusLabels[dossier.status] }}</AppBadge>
          </td>
          <td class="p-4 text-right text-sm text-primary whitespace-nowrap hidden sm:table-cell">Examiner →</td>
        </tr>
        <tr v-if="!dossiers.length">
          <td colspan="6" class="p-8 text-center text-sm text-base-content/40">
            <slot name="empty">Aucun dossier.</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import AppAvatar from '../ui/AppAvatar.vue'
import AppBadge from '../ui/AppBadge.vue'
import { statusLabels } from '../../config/labels'
import { formatEuro, authorName } from '../../utils/format'

defineProps({
  dossiers: {
    type: Array,
    required: true
  }
})

defineEmits(['select'])
</script>
