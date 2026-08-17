<template>
  <div class="min-h-screen bg-base-200 flex">
    <AppSidebar :links="links" :user="adminUser" :dark="true" @logout="logout" />
    <main class="flex-1 flex flex-col">
      <AppTopbar title="Phase Management" :userName="adminUser.name" :dark="true" />
      <div class="flex-1 p-8">
        <h1 class="text-2xl font-medium">Phase Management</h1>
        <p class="text-sm text-base-content/50 mt-1 mb-8">Configure campaign phases and submission windows.</p>

        <div class="mb-6">
          <label class="text-sm font-medium mb-2 block">Campaign</label>
          <select class="input w-64 bg-base-100 border border-base-300 text-sm" v-model="selectedCampaign">
            <option>Digital Transformation 2025</option>
            <option>Innovation Fund Q1</option>
          </select>
        </div>

        <div class="flex flex-col gap-4">
          <div
            v-for="phase in phases"
            :key="phase.name"
            class="bg-base-100 rounded-xl p-6 border-2"
            :style="`border-color: ${phase.color}`"
          >
            <div class="flex items-center gap-3 mb-2">
              <div class="w-8 h-8 rounded-full flex items-center justify-center" :style="`background: ${phase.bgColor}; color: ${phase.color}`">
                {{ phase.icon }}
              </div>
              <h2 class="font-medium">{{ phase.name }}</h2>
              <span class="text-xs font-medium px-2 py-0.5 rounded-full" :style="`background: ${phase.bgColor}; color: ${phase.color}`">
                {{ phase.status }}
              </span>
            </div>
            <p class="text-sm text-base-content/50 mb-4">{{ phase.description }}</p>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="text-xs text-base-content/50 mb-1 block">Start date</label>
                <input type="date" class="input w-full bg-base-200 border border-base-300 text-sm" v-model="phase.startDate" />
              </div>
              <div>
                <label class="text-xs text-base-content/50 mb-1 block">End date</label>
                <input type="date" class="input w-full bg-base-200 border border-base-300 text-sm" v-model="phase.endDate" />
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-end mt-6">
          <AppButton @click="save">Save phase settings</AppButton>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import AppSidebar from '../../components/layout/AppSidebar.vue'
import AppTopbar from '../../components/layout/AppTopbar.vue'
import AppButton from '../../components/ui/AppButton.vue'
import { useAuth } from '../../composables/useAuth'

const { logout } = useAuth()
const selectedCampaign = ref('Digital Transformation 2025')

const adminUser = {
  name: 'Jean-François Morea',
  role: 'Super Admin'
}

const links = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/dossiers', label: 'All Dossiers' },
  { to: '/admin/phases', label: 'Phase Management' },
]

const phases = reactive([
  {
    name: 'Opening phase',
    icon: '✓',
    status: 'Active',
    color: '#00C68D',
    bgColor: '#d1fae5',
    description: 'Submission window is active. Employees can submit project requests through the portal.',
    startDate: '',
    endDate: ''
  },
  {
    name: 'Review phase',
    icon: '⏱',
    status: 'Upcoming',
    color: '#f59e0b',
    bgColor: '#fef3c7',
    description: 'Commission reviews submitted dossiers. No new submissions are accepted during this phase.',
    startDate: '',
    endDate: ''
  },
  {
    name: 'Closure phase',
    icon: '📋',
    status: 'Upcoming',
    color: '#6495ed',
    bgColor: '#eef2ff',
    description: 'Final decisions are communicated to employees. The campaign is archived and results are published.',
    startDate: '',
    endDate: ''
  },
])

const save = () => {
  alert('Phase settings saved!')
}
</script>