<template>
  <div class="bg-base-100 rounded-xl border border-base-300">
    <div class="p-4 sm:p-5 border-b border-base-300">
      <p class="text-xs font-medium text-base-content/40">RÉPARTITION PAR STATUT</p>
    </div>
    <div class="p-4 sm:p-5 flex flex-col gap-4">
      <div v-for="row in rows" :key="row.status">
        <div class="flex justify-between items-baseline text-sm mb-1">
          <span class="font-medium">{{ statusLabels[row.status] }}</span>
          <span class="text-base-content/50">
            {{ row.count }} · {{ formatEuro(row.budget) }}
          </span>
        </div>
        <div class="h-2 rounded-full bg-base-200 overflow-hidden">
          <div
            :class="['h-full rounded-full transition-all duration-500', barColors[row.status]]"
            :style="{ width: row.percent + '%' }"
          ></div>
        </div>
      </div>
      <p v-if="!stats.total" class="text-sm text-base-content/50">Aucun dossier pour le moment.</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { statusLabels } from '../../config/labels'
import { formatEuro } from '../../utils/format'

const props = defineProps({
  // Réponse de GET /dossiers/stats : { total, byStatus: { pending, approved, rejected } }
  stats: {
    type: Object,
    required: true
  }
})

// Classes écrites en entier : Tailwind ne détecte pas les noms de classe construits dynamiquement
const barColors = {
  pending: 'bg-warning',
  approved: 'bg-success',
  rejected: 'bg-error',
}

const rows = computed(() =>
  ['pending', 'approved', 'rejected'].map((status) => {
    const { count, budget } = props.stats.byStatus[status]
    return {
      status,
      count,
      budget,
      percent: props.stats.total ? Math.round((count / props.stats.total) * 100) : 0,
    }
  })
)
</script>