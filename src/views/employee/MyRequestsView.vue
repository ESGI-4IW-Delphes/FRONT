<template>
  <AppLayout title="Mes demandes">
    <div class="flex justify-between items-start mb-6">
      <div>
        <h1 class="text-2xl font-medium">Mes demandes</h1>
        <p class="text-sm text-base-content/50 mt-1">{{ requests.length }} demandes déposées</p>
      </div>
      <AppButton @click="$router.push('/new-request')">+ Nouvelle demande</AppButton>
    </div>

    <div class="flex flex-col gap-3">
      <div
        v-for="request in requests"
        :key="request.id"
        class="bg-base-100 rounded-xl p-4 flex justify-between items-center border border-base-300"
      >
        <div>
          <p class="font-medium text-sm">{{ request.title }}</p>
          <p class="text-xs text-base-content/50 mt-1">
            {{ request.campaign }} · {{ request.date }} · <strong>{{ request.budget }}</strong>
          </p>
        </div>
        <AppBadge :variant="request.status">{{ statusLabels[request.status] }}</AppBadge>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import AppLayout from '../../components/layout/AppLayout.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import { statusLabels } from '../../config/labels'

const requests = [
  { id: 1, title: 'Migration cloud, phase 2', campaign: 'Transformation numérique', date: '08 janv. 2025', budget: '45 000 €', status: 'approved' },
  { id: 2, title: 'Tableau de bord analytique par IA', campaign: 'Fonds innovation T1', date: '12 janv. 2025', budget: '28 000 €', status: 'pending' },
  { id: 3, title: 'Installation de panneaux solaires', campaign: 'Initiative verte', date: '03 janv. 2025', budget: '120 000 €', status: 'rejected' },
]
</script>