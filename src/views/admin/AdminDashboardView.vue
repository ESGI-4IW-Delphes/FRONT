<template>
  <AppLayout title="Tableau de bord" :links="adminLinks">
    <h1 class="text-2xl font-medium">Vue d'ensemble</h1>
    <p class="text-sm text-base-content/50 mt-1 mb-6">Toutes les campagnes</p>

    <div class="grid grid-cols-4 gap-4 mb-8">
      <AppStat v-for="stat in stats" :key="stat.label" :value="stat.value" :label="stat.label" />
    </div>

    <div class="bg-base-100 rounded-xl border border-base-300 mb-6">
      <div class="p-5 border-b border-base-300">
        <p class="text-xs font-medium text-base-content/40">CAMPAGNES</p>
      </div>
      <table class="w-full">
        <thead>
          <tr class="text-xs text-base-content/40 border-b border-base-300">
            <th class="text-left p-4 font-medium">CAMPAGNE</th>
            <th class="text-left p-4 font-medium">CLÔTURE</th>
            <th class="text-right p-4 font-medium">DOSSIERS</th>
            <th class="text-right p-4 font-medium">PHASE</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="campaign in campaigns" :key="campaign.id" class="border-b border-base-300 last:border-0">
            <td class="p-4 text-sm font-medium">{{ campaign.name }}</td>
            <td class="p-4 text-sm text-base-content/50">{{ campaign.closes }}</td>
            <td class="p-4 text-sm text-right">{{ campaign.submissions }}</td>
            <td class="p-4 text-right">
              <AppBadge :variant="campaign.phase">{{ phaseLabels[campaign.phase] }}</AppBadge>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="bg-base-100 rounded-xl border border-base-300">
      <div class="p-5 border-b border-base-300 flex justify-between items-center">
        <p class="text-xs font-medium text-base-content/40">DOSSIERS EN ATTENTE</p>
        <span class="text-sm font-medium text-warning">{{ pending.length }} en attente</span>
      </div>
      <div
        v-for="dossier in pending"
        :key="dossier.id"
        class="p-4 border-b border-base-300 last:border-0 flex justify-between items-center hover:bg-base-200 cursor-pointer"
        @click="$router.push(`/commission/dossiers/${dossier.id}`)"
      >
        <div>
          <p class="text-sm font-medium">{{ dossier.title }}</p>
          <p class="text-xs text-base-content/50 mt-1">{{ dossier.employee }} · {{ dossier.campaign }}</p>
        </div>
        <div class="flex items-center gap-4">
          <span class="text-sm font-medium">{{ formatEuro(dossier.budget) }}</span>
          <AppBadge variant="pending">{{ statusLabels.pending }}</AppBadge>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { computed } from 'vue'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppStat from '../../components/ui/AppStat.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import { adminLinks } from '../../config/navigation'
import { phaseLabels, statusLabels } from '../../config/labels'
import { formatEuro } from '../../utils/format'
import { campaigns } from '../../mocks/campaigns'
import { dossiers } from '../../mocks/dossiers'

const pending = computed(() => dossiers.filter(d => d.status === 'pending'))

const stats = computed(() => {
  const approved = dossiers.filter(d => d.status === 'approved').length
  const rejected = dossiers.filter(d => d.status === 'rejected').length
  const decided = approved + rejected
  return [
    { value: dossiers.length, label: 'Dossiers déposés' },
    { value: approved, label: 'Approuvés' },
    { value: decided ? `${Math.round((approved / decided) * 100)} %` : '—', label: "Taux d'acceptation" },
    { value: formatEuro(dossiers.reduce((sum, d) => sum + d.budget, 0)), label: 'Budget total demandé' },
  ]
})
</script>
