<template>
  <AppLayout title="Mes demandes">
    <div class="flex justify-between items-start mb-6">
      <div>
        <h1 class="text-2xl font-medium">Mes demandes</h1>
        <p v-if="!loading && !error" class="text-sm text-base-content/50 mt-1">{{ requests.length }} demandes déposées</p>
      </div>
      <AppButton @click="$router.push('/new-request')">+ Nouvelle demande</AppButton>
    </div>

    <AppAsync :loading="loading" :error="error">
      <p v-if="!requests.length" class="text-sm text-base-content/50">
        Vous n'avez pas encore déposé de demande.
      </p>
      <div class="flex flex-col gap-3">
        <div
          v-for="request in requests"
          :key="request.id"
          class="bg-base-100 rounded-xl p-4 flex justify-between items-center border border-base-300"
        >
          <div>
            <p class="font-medium text-sm">{{ request.title }}</p>
            <p class="text-xs text-base-content/50 mt-1">
              {{ request.campaign_name }} · {{ formatDate(request.created_at) }} ·
              <strong>{{ formatEuro(request.budget_requested) }}</strong>
            </p>
          </div>
          <AppBadge :variant="request.status">{{ statusLabels[request.status] }}</AppBadge>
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
import { statusLabels } from '../../config/labels'
import { formatDate, formatEuro } from '../../utils/format'
import { useApi } from '../../composables/useApi'
import { useLoader } from '../../composables/useLoader'

const api = useApi()

const { data: requests, loading, error, load } = useLoader(() => api.get('/dossiers'), [])

onMounted(load)
</script>