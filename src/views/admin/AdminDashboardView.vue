<template>
  <AppLayout title="Tableau de bord">
    <h1 class="text-2xl font-medium">Vue d'ensemble</h1>
    <p class="text-sm text-base-content/50 mt-1 mb-6">Toutes les campagnes</p>

    <AppAsync :loading="loading" :error="error">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
        <AppStat v-for="stat in stats" :key="stat.label" :value="stat.value" :label="stat.label" />
      </div>

      <StatusBars v-if="statusStats" :stats="statusStats" class="mb-6" />

      <div class="bg-base-100 rounded-xl border border-base-300 mb-6">
        <div class="p-4 sm:p-5 border-b border-base-300">
          <p class="text-xs font-medium text-base-content/40">CAMPAGNES</p>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="text-xs text-base-content/40 border-b border-base-300">
                <th class="text-left p-3 sm:p-4 font-medium">CAMPAGNE</th>
                <th class="text-left p-3 sm:p-4 font-medium hidden sm:table-cell">CLÔTURE</th>
                <th class="text-right p-3 sm:p-4 font-medium">DOSSIERS</th>
                <th class="text-right p-3 sm:p-4 font-medium">PHASE</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="campaign in campaigns" :key="campaign.id" class="border-b border-base-300 last:border-0">
                <td class="p-3 sm:p-4 text-sm font-medium">{{ campaign.name }}</td>
                <td class="p-3 sm:p-4 text-sm text-base-content/50 hidden sm:table-cell">{{ formatDate(campaign.ends_at) }}</td>
                <td class="p-3 sm:p-4 text-sm text-right">{{ countFor(campaign) }}</td>
                <td class="p-3 sm:p-4 text-right">
                  <AppBadge :variant="campaign.phase">{{ phaseLabels[campaign.phase] }}</AppBadge>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="bg-base-100 rounded-xl border border-base-300">
        <div class="p-4 sm:p-5 border-b border-base-300 flex flex-wrap justify-between items-center gap-2">
          <p class="text-xs font-medium text-base-content/40">DOSSIERS EN ATTENTE</p>
          <span class="text-sm font-medium text-warning">{{ pending.length }} en attente</span>
        </div>
        <p v-if="!pending.length" class="p-4 text-sm text-base-content/50">Aucun dossier en attente.</p>
        <div
          v-for="dossier in pending"
          :key="dossier.id"
          class="p-4 border-b border-base-300 last:border-0 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 hover:bg-base-200 cursor-pointer"
          @click="$router.push(`/commission/dossiers/${dossier.id}`)"
        >
          <div class="min-w-0">
            <p class="text-sm font-medium">{{ dossier.title }}</p>
            <p class="text-xs text-base-content/50 mt-1">{{ authorName(dossier) }} · {{ dossier.campaign_name }}</p>
          </div>
          <div class="flex items-center gap-3 sm:gap-4">
            <span class="text-sm font-medium whitespace-nowrap">{{ formatEuro(dossier.budget_requested) }}</span>
            <AppBadge variant="pending">{{ statusLabels.pending }}</AppBadge>
          </div>
        </div>
      </div>
    </AppAsync>
  </AppLayout>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import AppLayout from '../../components/layout/AppLayout.vue'
import StatusBars from '../../components/dossier/StatusBars.vue'
import AppAsync from '../../components/ui/AppAsync.vue'
import AppStat from '../../components/ui/AppStat.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import { phaseLabels, statusLabels } from '../../config/labels'
import { formatDate, formatEuro, authorName } from '../../utils/format'
import { useApi } from '../../composables/useApi'
import { useLoader } from '../../composables/useLoader'

const api = useApi()

const { data: campaigns, loading: loadingCampaigns, error: errorCampaigns, load: loadCampaigns } =
  useLoader(() => api.get('/campaigns'), [])
const { data: dossiers, loading: loadingDossiers, error: errorDossiers, load: loadDossiers } =
  useLoader(() => api.get('/dossiers'), [])
const { data: statusStats, loading: loadingStats, error: errorStats, load: loadStats } =
  useLoader(() => api.get('/dossiers/stats'))

onMounted(() => Promise.all([loadCampaigns(), loadDossiers(), loadStats()]))

const loading = computed(() => loadingCampaigns.value || loadingDossiers.value || loadingStats.value)
const error = computed(() => errorCampaigns.value || errorDossiers.value || errorStats.value)

const pending = computed(() => dossiers.value.filter(d => d.status === 'pending'))

const countFor = (campaign) => dossiers.value.filter(d => d.campaign_id === campaign.id).length

const stats = computed(() => {
  const approved = dossiers.value.filter(d => d.status === 'approved').length
  const rejected = dossiers.value.filter(d => d.status === 'rejected').length
  const decided = approved + rejected
  const totalBudget = dossiers.value.reduce((sum, d) => sum + Number(d.budget_requested), 0)
  return [
    { value: dossiers.value.length, label: 'Dossiers déposés' },
    { value: approved, label: 'Approuvés' },
    { value: decided ? `${Math.round((approved / decided) * 100)} %` : '—', label: "Taux d'acceptation" },
    { value: formatEuro(totalBudget), label: 'Budget total demandé' },
  ]
})
</script>
