<template>
  <AppLayout title="Tableau de bord">
    <h1 class="text-2xl font-medium mb-1">Bon retour, {{ user.name.split(' ')[0] }}</h1>
    <p class="text-sm text-base-content/50 mb-6">Voici les campagnes en cours.</p>

    <AppButton @click="$router.push('/new-request')" class="mb-8">
      + Déposer une demande de projet
    </AppButton>

    <p class="text-xs font-medium text-base-content/40 mb-3">CAMPAGNES</p>
    <AppAsync :loading="loading" :error="error">
      <p v-if="!campaigns.length" class="text-sm text-base-content/50">Aucune campagne pour le moment.</p>
      <div class="flex flex-col gap-3">
        <div
          v-for="campaign in campaigns"
          :key="campaign.id"
          class="bg-base-100 rounded-xl p-4 flex items-center gap-4 border border-base-300"
        >
          <div class="w-10 h-10 rounded-lg flex items-center justify-center text-lg bg-primary/15">💼</div>
          <div class="flex-1">
            <p class="text-sm font-medium">{{ campaign.name }}</p>
            <p class="text-xs text-base-content/50 mt-0.5">
              📅 Clôture le {{ formatDate(campaign.ends_at) }} · Budget {{ formatEuro(campaign.budget_total) }}
            </p>
          </div>
          <AppBadge :variant="campaign.phase">{{ phaseLabels[campaign.phase] }}</AppBadge>
        </div>
      </div>
    </AppAsync>
  </AppLayout>
</template>

<script setup>
import { onMounted } from 'vue'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import AppAsync from '../../components/ui/AppAsync.vue'
import { phaseLabels } from '../../config/labels'
import { formatDate, formatEuro } from '../../utils/format'
import { useAuth } from '../../composables/useAuth'
import { useApi } from '../../composables/useApi'
import { useLoader } from '../../composables/useLoader'

const { user } = useAuth()
const api = useApi()

const { data: campaigns, loading, error, load } = useLoader(() => api.get('/campaigns'), [])

onMounted(load)
</script>
