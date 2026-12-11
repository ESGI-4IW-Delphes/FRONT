<template>
  <AppLayout title="Nouvelle demande">
    <div class="max-w-2xl mx-auto">
      <AppStepper :steps="steps" :current="currentStep" class="mb-8" />

      <div class="bg-base-100 rounded-xl p-8 border border-base-300">

        <div v-if="currentStep === 0">
          <h2 class="text-lg font-medium mb-1">Choisir une campagne</h2>
          <p class="text-sm text-base-content/50 mb-6">Sélectionnez la campagne de votre demande de projet.</p>
          <div class="flex flex-col gap-4">
            <AppAsync :loading="campaignsLoading" :error="campaignsError">
              <AppSelect
                label="Campagne"
                placeholder="Choisir une campagne"
                :options="campaignOptions"
                :required="true"
                :error="errors.campaign"
                v-model="form.campaign"
              />
              <p v-if="!campaignOptions.length" class="text-sm text-base-content/50 mt-1">
                Aucune campagne ouverte pour le moment.
              </p>
            </AppAsync>
            <AppInput
              label="Titre du projet"
              placeholder="ex. Modernisation de l'infrastructure cloud"
              :required="true"
              :error="errors.title"
              v-model="form.title"
            />
          </div>
        </div>

        <div v-if="currentStep === 1">
          <h2 class="text-lg font-medium mb-1">Description du projet</h2>
          <p class="text-sm text-base-content/50 mb-6">Décrivez votre projet en détail.</p>
          <div class="flex flex-col gap-4">
            <AppInput
              label="Description"
              placeholder="Décrivez le projet, son périmètre et les résultats attendus…"
              type="textarea"
              :required="true"
              :error="errors.description"
              v-model="form.description"
            />
            <AppInput
              label="Objectifs stratégiques"
              placeholder="En quoi ce projet sert la stratégie de l'entreprise ?"
              type="textarea"
              v-model="form.objectives"
            />
          </div>
        </div>

        <div v-if="currentStep === 2">
          <h2 class="text-lg font-medium mb-1">Budget et calendrier</h2>
          <p class="text-sm text-base-content/50 mb-6">Indiquez le budget demandé et l'échéance visée.</p>
          <div class="grid grid-cols-2 gap-4">
            <AppInput
              label="Budget estimé (€)"
              placeholder="0"
              type="number"
              :required="true"
              :error="errors.budget"
              v-model="form.budget"
            />
            <AppInput
              label="Échéance"
              placeholder="ex. T2 2025"
              v-model="form.timeline"
            />
          </div>
        </div>

        <div v-if="currentStep === 3">
          <h2 class="text-lg font-medium mb-1">Vérifier et envoyer</h2>
          <p class="text-sm text-base-content/50 mb-6">Relisez votre demande avant de l'envoyer.</p>
          <div class="flex flex-col">
            <div
              v-for="(value, label) in reviewData"
              :key="label"
              class="flex border-b border-base-300 py-3 last:border-0"
            >
              <span class="text-sm text-base-content/50 w-32 shrink-0">{{ label }}</span>
              <span class="text-sm font-medium">{{ value || '—' }}</span>
            </div>
          </div>
        </div>

        <p v-if="submitError" class="text-sm text-error mt-4" role="alert">{{ submitError }}</p>

        <div class="flex justify-between mt-8">
          <AppButton variant="ghost" @click="previous">
            ← {{ currentStep === 0 ? 'Annuler' : 'Retour' }}
          </AppButton>
          <AppButton
            :variant="currentStep === 3 ? 'success' : 'primary'"
            :loading="submitting"
            @click="currentStep < 3 ? nextStep() : submit()"
          >
            {{ currentStep === 3 ? '✓ Envoyer la demande' : 'Continuer →' }}
          </AppButton>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppInput from '../../components/ui/AppInput.vue'
import AppSelect from '../../components/ui/AppSelect.vue'
import AppStepper from '../../components/ui/AppStepper.vue'
import AppAsync from '../../components/ui/AppAsync.vue'
import { useApi } from '../../composables/useApi'
import { useLoader } from '../../composables/useLoader'

const router = useRouter()
const api = useApi()

const currentStep = ref(0)
const steps = ['Campagne', 'Description', 'Budget', 'Vérification']

const { data: campaigns, loading: campaignsLoading, error: campaignsError, load } =
  useLoader(() => api.get('/campaigns'), [])
onMounted(load)

const campaignOptions = computed(() =>
  campaigns.value
    .filter(c => c.phase === 'ouverture')
    .map(c => ({ value: c.id, label: c.name }))
)

const form = reactive({
  campaign: '',
  title: '',
  description: '',
  objectives: '',
  budget: '',
  timeline: '',
})

const errors = reactive({
  campaign: '',
  title: '',
  description: '',
  budget: '',
})

const submitting = ref(false)
const submitError = ref('')

const reviewData = computed(() => ({
  'Campagne': campaignOptions.value.find(c => c.value === form.campaign)?.label,
  'Titre': form.title,
  'Description': form.description,
  'Budget': form.budget ? `${form.budget} €` : '',
  'Échéance': form.timeline,
}))

const previous = () => {
  if (currentStep.value > 0) currentStep.value--
  else router.push('/dashboard')
}

const nextStep = () => {
  Object.keys(errors).forEach(k => errors[k] = '')

  if (currentStep.value === 0) {
    if (!form.campaign) { errors.campaign = 'Veuillez choisir une campagne'; return }
    if (!form.title) { errors.title = 'Le titre du projet est obligatoire'; return }
  }
  if (currentStep.value === 1) {
    if (!form.description) { errors.description = 'La description est obligatoire'; return }
  }
  if (currentStep.value === 2) {
    if (!form.budget || Number(form.budget) <= 0) { errors.budget = 'Indiquez un budget supérieur à 0'; return }
  }

  currentStep.value++
}

const submit = async () => {
  if (submitting.value) return
  submitting.value = true
  submitError.value = ''
  try {
    await api.post('/dossiers', {
      campaignId: form.campaign,
      title: form.title,
      content: {
        description: form.description,
        objectives: form.objectives,
        timeline: form.timeline,
      },
      budgetRequested: Number(form.budget),
    })
    router.push('/confirmation')
  } catch (err) {
    submitError.value = err.message
  } finally {
    submitting.value = false
  }
}
</script>
