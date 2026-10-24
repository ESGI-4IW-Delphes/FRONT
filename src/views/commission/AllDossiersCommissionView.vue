<template>
  <AppLayout title="Tous les dossiers">
    <h1 class="text-2xl font-medium mb-6">Tous les dossiers</h1>
    <AppAsync :loading="loading" :error="error">
      <DossierExplorer :dossiers="dossiers" @select="open" />
    </AppAsync>
  </AppLayout>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppAsync from '../../components/ui/AppAsync.vue'
import DossierExplorer from '../../components/dossier/DossierExplorer.vue'
import { useApi } from '../../composables/useApi'
import { useLoader } from '../../composables/useLoader'

const router = useRouter()
const api = useApi()

const { data: dossiers, loading, error, load } = useLoader(() => api.get('/dossiers'), [])
onMounted(load)

const open = (dossier) => router.push(`/commission/dossiers/${dossier.id}`)
</script>
