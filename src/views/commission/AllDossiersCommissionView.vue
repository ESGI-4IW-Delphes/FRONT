<template>
  <AppLayout title="Tous les dossiers" :links="commissionLinks">
    <h1 class="text-2xl font-medium mb-6">Tous les dossiers</h1>
    <DossierExplorer :dossiers="dossiers" @select="open" />
  </AppLayout>
</template>

<script setup>
import { useRouter } from 'vue-router'
import AppLayout from '../../components/layout/AppLayout.vue'
import DossierExplorer from '../../components/dossier/DossierExplorer.vue'
import { commissionLinks } from '../../config/navigation'
import { dossiers } from '../../mocks/dossiers'

const router = useRouter()

const open = (dossier) => router.push(`/commission/dossiers/${dossier.id}`)
</script>
