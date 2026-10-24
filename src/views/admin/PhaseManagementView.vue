<template>
  <AppLayout title="Gestion des phases">
    <h1 class="text-2xl font-medium">Gestion des phases</h1>
    <p class="text-sm text-base-content/50 mt-1 mb-8">Choisissez la phase en cours de chaque campagne.</p>

    <AppAsync :loading="loading" :error="error">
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
    </AppAsync>

    <AppModal v-model="confirmVisible">
      <template #title>Changer de phase ?</template>
      <p v-if="campaign && target">
        La campagne « {{ campaign.name }} » passera en phase « {{ target.name }} ».
        {{ target.key === 'ouverture'
          ? 'Les employés pourront de nouveau déposer des dossiers.'
          : 'Les employés ne pourront plus déposer de nouveaux dossiers.' }}
      </p>
      <p v-if="saveError" role="alert" class="text-error mt-2">{{ saveError }}</p>
      <template #actions>
        <AppButton v-if="!saving" variant="ghost" @click="showConfirm = false">Annuler</AppButton>
        <AppButton :loading="saving" @click="confirmChange">Confirmer</AppButton>
      </template>
    </AppModal>
  </AppLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppAsync from '../../components/ui/AppAsync.vue'
import AppSelect from '../../components/ui/AppSelect.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppModal from '../../components/ui/AppModal.vue'
import { useApi } from '../../composables/useApi'
import { useLoader } from '../../composables/useLoader'

const api = useApi()

const { data: campaigns, loading, error, load } = useLoader(() => api.get('/campaigns'), [])

const selectedId = ref('')
const showConfirm = ref(false)
const target = ref(null)
const saving = ref(false)
const saveError = ref('')
const confirmVisible = computed({
  get: () => showConfirm.value,
  set: (value) => {
    if (!saving.value) showConfirm.value = value
  },
})

onMounted(async () => {
  await load()
  selectedId.value = campaigns.value[0]?.id ?? ''
})

const phases = [
  { key: 'ouverture', name: 'Ouverture', icon: '📥', description: 'Les employés peuvent déposer leurs demandes de projet.' },
  { key: 'fermeture', name: 'Fermeture', icon: '⏱', description: 'Les dépôts sont fermés. La commission examine les dossiers.' },
  { key: 'cloture', name: 'Clôture', icon: '📋', description: 'La campagne est en phase de clôture et les dépôts sont fermés.' },
]

const campaignOptions = computed(() =>
  campaigns.value.map(c => ({ value: c.id, label: c.name }))
)

const campaign = computed(() =>
  campaigns.value.find(c => c.id === selectedId.value)
)

const askChange = (phase) => {
  target.value = phase
  saveError.value = ''
  showConfirm.value = true
}

const confirmChange = async () => {
  if (saving.value) return
  const selectedCampaign = campaign.value
  const selectedPhase = target.value
  if (!selectedCampaign || !selectedPhase) {
    saveError.value = 'Choisissez une campagne et une phase.'
    return
  }
  saving.value = true
  saveError.value = ''
  try {
    const updated = await api.patch(`/campaigns/${selectedCampaign.id}/phase`, { phase: selectedPhase.key })
    selectedCampaign.phase = updated.phase
    showConfirm.value = false
  } catch (err) {
    saveError.value = err.message
  } finally {
    saving.value = false
  }
}
</script>
