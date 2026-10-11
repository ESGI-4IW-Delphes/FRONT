<template>
  <AppLayout title="Gestion des phases" :links="adminLinks">
    <h1 class="text-2xl font-medium">Gestion des phases</h1>
    <p class="text-sm text-base-content/50 mt-1 mb-8">Choisissez la phase en cours de chaque campagne.</p>
    <p class="text-sm text-warning mb-6">Mode démonstration : les changements ne sont pas enregistrés ni appliqués aux dépôts.</p>

    <AppSelect
      class="w-72 mb-6"
      label="Campagne"
      placeholder="Choisir une campagne"
      :options="campaignOptions"
      v-model="selectedId"
    />

    <div v-if="campaign" class="flex flex-col gap-4">
      <div
        v-for="phase in phases"
        :key="phase.key"
        class="bg-base-100 rounded-xl p-6 border-2"
        :class="campaign.phase === phase.key ? 'border-primary' : 'border-base-300'"
      >
        <div class="flex items-center justify-between mb-2">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full flex items-center justify-center bg-base-300">{{ phase.icon }}</div>
            <h2 class="font-medium">{{ phase.name }}</h2>
            <AppBadge v-if="campaign.phase === phase.key" variant="open">Phase actuelle</AppBadge>
          </div>
          <AppButton
            v-if="campaign.phase !== phase.key"
            variant="outline"
            size="sm"
            @click="askChange(phase)"
          >Passer à cette phase</AppButton>
        </div>
        <p class="text-sm text-base-content/50">{{ phase.description }}</p>
      </div>
    </div>

    <AppModal v-model="showConfirm">
      <template #title>Changer de phase ?</template>
      <p v-if="campaign && target">
        La campagne « {{ campaign.name }} » passera en phase « {{ target.name }} ».
        Ce changement est une simulation et ne modifie pas les dépôts.
      </p>
      <template #actions>
        <AppButton variant="ghost" @click="showConfirm = false">Annuler</AppButton>
        <AppButton @click="confirmChange">Confirmer</AppButton>
      </template>
    </AppModal>
  </AppLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppSelect from '../../components/ui/AppSelect.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppModal from '../../components/ui/AppModal.vue'
import { adminLinks } from '../../config/navigation'
import { campaigns as mockCampaigns } from '../../mocks/campaigns'

const campaigns = ref(mockCampaigns.map(c => ({ ...c })))
const selectedId = ref(1)
const showConfirm = ref(false)
const target = ref(null)

const phases = [
  { key: 'ouverture', name: 'Ouverture', icon: '📥', description: 'Les employés peuvent déposer leurs demandes de projet.' },
  { key: 'fermeture', name: 'Fermeture', icon: '⏱', description: 'Les dépôts sont fermés. La commission examine les dossiers.' },
  { key: 'cloture', name: 'Clôture', icon: '📋', description: 'Les décisions sont définitives et la campagne est archivée.' },
]

const campaignOptions = computed(() =>
  campaigns.value.map(c => ({ value: c.id, label: c.name }))
)

const campaign = computed(() =>
  campaigns.value.find(c => c.id === selectedId.value)
)

const askChange = (phase) => {
  target.value = phase
  showConfirm.value = true
}

const confirmChange = () => {
  campaign.value.phase = target.value.key
  showConfirm.value = false
}
</script>
