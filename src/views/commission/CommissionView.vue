<template>
  <AppLayout title="À examiner" :links="commissionLinks">
    <div class="mb-6">
      <h1 class="text-2xl font-medium">Dossiers à examiner</h1>
      <p class="text-sm text-base-content/50 mt-1">{{ pending.length }} dossiers en attente de décision</p>
    </div>

    <div class="bg-base-100 rounded-xl border border-base-300">
      <DossierTable :dossiers="pending" @select="open">
        <template #empty>Aucun dossier en attente. Bon travail !</template>
      </DossierTable>
    </div>
  </AppLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import AppLayout from '../../components/layout/AppLayout.vue'
import DossierTable from '../../components/dossier/DossierTable.vue'
import { commissionLinks } from '../../config/navigation'
import { dossiers } from '../../mocks/dossiers'

const router = useRouter()

const pending = computed(() => dossiers.filter(d => d.status === 'pending'))

const open = (dossier) => router.push(`/commission/dossiers/${dossier.id}`)
</script>
