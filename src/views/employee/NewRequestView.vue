<template>
  <AppLayout title="Nouvelle demande">
    <div class="max-w-2xl mx-auto">
      <AppStepper :steps="steps" :current="currentStep" class="mb-8" />

      <div class="bg-base-100 rounded-xl p-8 border border-base-300">

        <div v-if="currentStep === 0">
          <h2 class="text-lg font-medium mb-1">Choisir une campagne</h2>
          <p class="text-sm text-base-content/50 mb-6">Sélectionnez la campagne de votre demande de projet.</p>
          <div class="flex flex-col gap-4">
            <AppSelect
              label="Campagne"
              placeholder="Choisir une campagne"
              :options="campaigns"
              :required="true"
              :error="errors.campaign"
              v-model="form.campaign"
            />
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

        <div class="flex justify-between mt-8">
          <AppButton variant="ghost" @click="previous">
            ← {{ currentStep === 0 ? 'Annuler' : 'Retour' }}
          </AppButton>
          <AppButton
            :variant="currentStep === 3 ? 'success' : 'primary'"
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
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppInput from '../../components/ui/AppInput.vue'
import AppSelect from '../../components/ui/AppSelect.vue'
import AppStepper from '../../components/ui/AppStepper.vue'

const router = useRouter()

const currentStep = ref(0)
const steps = ['Campagne', 'Description', 'Budget', 'Vérification']

const campaigns = [
  { value: 1, label: 'Transformation numérique 2025' },
  { value: 2, label: 'Fonds innovation T1' },
  { value: 3, label: 'Initiative verte' },
]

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

const reviewData = computed(() => ({
  'Campagne': campaigns.find(c => c.value === form.campaign)?.label,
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

const submit = () => {
  router.push('/confirmation')
}
</script>
