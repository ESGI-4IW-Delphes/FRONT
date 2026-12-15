<template>
  <div class="bg-base-100 rounded-xl border border-base-300">
    <div class="p-4 border-b border-base-300 flex items-center gap-3">
      <input
        type="text"
        placeholder="Rechercher par titre ou employé…"
        class="input flex-1 bg-base-200 border border-base-300 text-sm"
        v-model="search"
      />
      <AppSelect
        class="w-48"
        placeholder="Tous les statuts"
        :options="statusOptions"
        v-model="status"
      />
      <span class="text-sm text-base-content/50 whitespace-nowrap">
        {{ filtered.length }} {{ filtered.length > 1 ? 'dossiers' : 'dossier' }}
      </span>
      <AppButton variant="outline" size="sm" @click="exportCsv">
        Exporter en CSV
      </AppButton>
    </div>
    <DossierTable :dossiers="filtered" @select="$emit('select', $event)">
      <template #empty>Aucun dossier ne correspond à votre recherche.</template>
    </DossierTable>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import AppSelect from '../ui/AppSelect.vue'
import AppButton from '../ui/AppButton.vue'
import DossierTable from './DossierTable.vue'
import { statusLabels } from '../../config/labels'
import { authorName } from '../../utils/format'
import { dossiersToCsv, downloadCsv } from '../../utils/exportCsv'

const props = defineProps({
  dossiers: {
    type: Array,
    required: true
  }
})

defineEmits(['select'])

const search = ref('')
const status = ref('')

const statusOptions = ['pending', 'approved', 'rejected'].map(value => ({
  value,
  label: statusLabels[value],
}))

const filtered = computed(() => {
  const query = search.value.toLowerCase()
  return props.dossiers.filter(d =>
    (d.title.toLowerCase().includes(query) || authorName(d).toLowerCase().includes(query)) &&
    (!status.value || d.status === status.value)
  )
})

// On exporte ce que l'utilisateur voit : la recherche et le filtre de statut sont pris en compte
const exportCsv = () => {
  const day = new Date().toISOString().slice(0, 10)
  downloadCsv(`kairos-dossiers-${day}.csv`, dossiersToCsv(filtered.value))
}
</script>