<template>
  <AppLayout title="Gestion des phases">
    <div class="flex justify-between items-start mb-8">
      <div>
        <h1 class="text-2xl font-medium">Gestion des phases</h1>
        <p class="text-sm text-base-content/50 mt-1">Créez une campagne et choisissez sa phase en cours.</p>
      </div>
      <AppButton :loading="creating" @click="openCreate">+ Nouvelle campagne</AppButton>
    </div>

    <p v-if="createNotice" role="alert" class="text-sm text-warning mb-4">{{ createNotice }}</p>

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

    <AppModal v-model="createVisible">
      <template #title>Nouvelle campagne</template>
      <div class="flex flex-col gap-4">
        <AppInput label="Nom" :required="true" :error="createErrors.name" v-model="newCampaign.name" />
        <AppInput label="Description" type="textarea" :rows="3" v-model="newCampaign.description" />
        <AppInput
          label="Budget total (€)"
          type="number"
          :required="true"
          :error="createErrors.budget"
          v-model="newCampaign.budgetTotal"
        />
        <div class="grid grid-cols-2 gap-4">
          <AppInput label="Début" type="date" v-model="newCampaign.startsAt" />
          <AppInput label="Fin" type="date" :error="createErrors.dates" v-model="newCampaign.endsAt" />
        </div>
        <p v-if="createError" role="alert" class="text-error">{{ createError }}</p>
      </div>
      <template #actions>
        <AppButton v-if="!creating" variant="ghost" @click="showCreate = false">Annuler</AppButton>
        <AppButton :loading="creating" @click="createCampaign">Créer</AppButton>
      </template>
    </AppModal>
  </AppLayout>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppAsync from '../../components/ui/AppAsync.vue'
import AppSelect from '../../components/ui/AppSelect.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppInput from '../../components/ui/AppInput.vue'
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

const showCreate = ref(false)
const creating = ref(false)
const createError = ref('')
const createNotice = ref('')
const createErrors = reactive({ name: '', budget: '', dates: '' })
const newCampaign = reactive({ name: '', description: '', budgetTotal: '', startsAt: '', endsAt: '' })
const createVisible = computed({
  get: () => showCreate.value,
  set: (value) => {
    if (!creating.value) showCreate.value = value
  },
})

const openCreate = () => {
  if (creating.value) return
  Object.assign(newCampaign, { name: '', description: '', budgetTotal: '', startsAt: '', endsAt: '' })
  Object.assign(createErrors, { name: '', budget: '', dates: '' })
  createError.value = ''
  createNotice.value = ''
  showCreate.value = true
}

const createCampaign = async () => {
  if (creating.value) return
  Object.assign(createErrors, { name: '', budget: '', dates: '' })
  createError.value = ''

  if (!newCampaign.name.trim()) {
    createErrors.name = 'Le nom est obligatoire'
    return
  }
  const budget = Number(newCampaign.budgetTotal)
  if (newCampaign.budgetTotal === '' || !Number.isFinite(budget) || budget < 0) {
    createErrors.budget = 'Indiquez un budget (0 ou plus)'
    return
  }
  if (newCampaign.startsAt && newCampaign.endsAt && newCampaign.endsAt < newCampaign.startsAt) {
    createErrors.dates = 'La fin doit être après le début'
    return
  }

  creating.value = true
  try {
    const created = await api.post('/campaigns', {
      name: newCampaign.name.trim(),
      description: newCampaign.description.trim() || null,
      budgetTotal: budget,
      startsAt: newCampaign.startsAt || null,
      endsAt: newCampaign.endsAt || null,
    })
    showCreate.value = false
    await load()
    if (error.value) {
      createNotice.value = "La campagne a été créée, mais la liste n'a pas pu être rechargée."
    } else {
      selectedId.value = created.id
    }
  } catch (err) {
    createError.value = err.status === 0
      ? "Création non confirmée. Vérifiez la liste des campagnes avant de réessayer."
      : err.message
  } finally {
    creating.value = false
  }
}
</script>
