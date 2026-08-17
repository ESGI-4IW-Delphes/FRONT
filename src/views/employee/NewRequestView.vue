<template>
  <div class="min-h-screen bg-base-200 flex">
    <AppSidebar :links="links" :user="user" @logout="logout" />
    <main class="flex-1 flex flex-col">
      <AppTopbar title="New Request" :userName="user.name" />
      <div class="flex-1 p-8">
        <div class="max-w-2xl mx-auto">

          <div class="flex items-center gap-2 mb-8">
            <template v-for="(step, i) in steps" :key="i">
              <div class="flex items-center gap-2">
                <div
                  class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium"
                  :style="currentStep >= i
                    ? 'background: #6495ed; color: white'
                    : 'background: #e5e7eb; color: #9ca3af'"
                >{{ i + 1 }}</div>
                <span
                  class="text-sm"
                  :style="currentStep === i
                    ? 'color: #6495ed; font-weight: 500'
                    : 'color: #9ca3af'"
                >{{ step }}</span>
              </div>
              <div v-if="i < steps.length - 1" class="flex-1 h-px bg-base-300"></div>
            </template>
          </div>

          <div class="bg-base-100 rounded-xl p-8 border border-base-200">

            <div v-if="currentStep === 0">
              <h2 class="text-lg font-medium mb-1">Select campaign</h2>
              <p class="text-sm text-base-content/50 mb-6">Choose the campaign for your project request.</p>
              <div class="flex flex-col gap-4">
                <div>
                  <label class="text-sm font-medium mb-2 block">Campaign <span class="text-red-400">*</span></label>
                  <select class="input w-full bg-base-200 border border-base-300" v-model="form.campaign" :class="{'border-red-400': errors.campaign}">
                    <option value="">Select a campaign</option>
                    <option>Digital Transformation 2025</option>
                    <option>Innovation Fund Q1</option>
                    <option>Green Initiative</option>
                  </select>
                  <p v-if="errors.campaign" class="text-xs text-red-400 mt-1">{{ errors.campaign }}</p>
                </div>
                <AppInput
                  label="Project title"
                  placeholder="e.g. Cloud Infrastructure Upgrade"
                  :required="true"
                  :error="errors.title"
                  v-model="form.title"
                />
              </div>
            </div>

            <div v-if="currentStep === 1">
              <h2 class="text-lg font-medium mb-1">Project description</h2>
              <p class="text-sm text-base-content/50 mb-6">Describe your project in detail.</p>
              <div class="flex flex-col gap-4">
                <AppInput
                  label="Description"
                  placeholder="Describe the project, its scope, and expected outcomes..."
                  type="textarea"
                  :required="true"
                  :error="errors.description"
                  v-model="form.description"
                />
                <AppInput
                  label="Strategic objectives"
                  placeholder="How does this project align with company strategy?"
                  type="textarea"
                  v-model="form.objectives"
                />
              </div>
            </div>

            <div v-if="currentStep === 2">
              <h2 class="text-lg font-medium mb-1">Budget & attachments</h2>
              <p class="text-sm text-base-content/50 mb-6">Specify the budget and upload supporting documents.</p>
              <div class="flex flex-col gap-4">
                <div class="grid grid-cols-2 gap-4">
                  <AppInput
                    label="Estimated budget (€)"
                    placeholder="0"
                    type="number"
                    :required="true"
                    :error="errors.budget"
                    v-model="form.budget"
                  />
                  <AppInput
                    label="Timeline"
                    placeholder="e.g. Q2 2025"
                    v-model="form.timeline"
                  />
                </div>
                <div>
                  <label class="text-sm font-medium mb-2 block">Attachments</label>
                  <div class="border-2 border-dashed border-base-300 rounded-xl p-8 text-center text-sm text-base-content/40 cursor-pointer hover:border-base-400">
                    <div class="text-2xl mb-2">↑</div>
                    <p>Drop files or click to upload</p>
                    <p class="text-xs mt-1">PDF, DOCX, XLSX — up to 10MB</p>
                    <p class="text-xs mt-2" style="color: #6495ed">+ Simulate file upload</p>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="currentStep === 3">
              <h2 class="text-lg font-medium mb-1">Review & submit</h2>
              <p class="text-sm text-base-content/50 mb-6">Review your submission before sending.</p>
              <div class="flex flex-col gap-3">
                <div v-for="(value, label) in reviewData" :key="label" class="flex border-b border-base-200 py-3 last:border-0">
                  <span class="text-sm text-base-content/40 w-32">{{ label }}</span>
                  <span class="text-sm font-medium">{{ value || '—' }}</span>
                </div>
              </div>
            </div>

            <div class="flex justify-between mt-8">
              <button
                class="btn btn-ghost text-sm rounded-xl"
                @click="currentStep > 0 ? currentStep-- : $router.push('/dashboard')"
              >
                ← {{ currentStep === 0 ? 'Cancel' : 'Back' }}
              </button>
              <AppButton
                @click="currentStep < 3 ? nextStep() : submit()"
                :style="currentStep === 3 ? 'background: #00C68D; color: white; border: none' : ''"
              >
                {{ currentStep === 3 ? '✓ Submit request' : 'Continue →' }}
              </AppButton>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import AppSidebar from '../../components/layout/AppSidebar.vue'
import AppTopbar from '../../components/layout/AppTopbar.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppInput from '../../components/ui/AppInput.vue'
import { useAuth } from '../../composables/useAuth'

const router = useRouter()
const { user, logout } = useAuth()

const currentStep = ref(0)
const steps = ['Campaign', 'Description', 'Budget & Files', 'Review']

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/new-request', label: '+ New Request' },
  { to: '/my-requests', label: 'My Requests' },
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
  Campaign: form.campaign,
  Title: form.title,
  Description: form.description,
  Budget: form.budget ? `€${form.budget}` : '',
  Timeline: form.timeline,
}))

const nextStep = () => {
  //errors
  Object.keys(errors).forEach(k => errors[k] = '')

  if (currentStep.value === 0) {
    if (!form.campaign) { errors.campaign = 'Please select a campaign'; return }
    if (!form.title) { errors.title = 'Project title is required'; return }
  }
  if (currentStep.value === 1) {
    if (!form.description) { errors.description = 'Description is required'; return }
  }
  if (currentStep.value === 2) {
    if (!form.budget) { errors.budget = 'Budget is required'; return }
  }

  currentStep.value++
}

const submit = () => {
  router.push('/confirmation')
}
</script>