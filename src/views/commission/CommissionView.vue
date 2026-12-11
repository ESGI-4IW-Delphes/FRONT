<template>
  <AppLayout title="À examiner">
    <div class="mb-6">
      <h1 class="text-2xl font-medium">Dossiers à examiner</h1>
      <p v-if="!loading && !error" class="text-sm text-base-content/50 mt-1">{{ pending.length }} dossiers en attente de décision</p>
    </div>

    <AppAsync :loading="loading" :error="error">
      <div class="bg-base-100 rounded-xl border border-base-300">
        <DossierTable :dossiers="pending" @select="open">
          <template #empty>Aucun dossier en attente. Bon travail !</template>
        </DossierTable>
      </div>
    </AppAsync>
  </AppLayout>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppAsync from '../../components/ui/AppAsync.vue'
import DossierTable from '../../components/dossier/DossierTable.vue'
import { useApi } from '../../composables/useApi'
import { useLoader } from '../../composables/useLoader'

const router = useRouter()
const api = useApi()

const { data: dossiers, loading, error, load } = useLoader(() => api.get('/dossiers'), [])
onMounted(load)

const pending = computed(() => dossiers.value.filter(d => d.status === 'pending'))

const open = (dossier) => router.push(`/commission/dossiers/${dossier.id}`)
</script>
