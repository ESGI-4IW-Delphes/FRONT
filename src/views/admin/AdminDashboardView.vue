<template>
  <div class="min-h-screen bg-base-200 flex">
    <AppSidebar :links="links" :user="adminUser" :dark="true" @logout="logout" />
    <main class="flex-1 flex flex-col">
      <AppTopbar title="Dashboard" :userName="adminUser.name" :dark="true" />
      <div class="flex-1 p-8">
        <h1 class="text-2xl font-medium">Overview</h1>
        <p class="text-sm text-base-content/50 mt-1 mb-6">All campaigns · January 2025</p>

        <div class="grid grid-cols-4 gap-4 mb-8">
          <div v-for="stat in stats" :key="stat.label" class="bg-base-100 rounded-xl p-5 border border-base-200">
            <p class="text-3xl font-medium">{{ stat.value }}</p>
            <p class="text-sm text-base-content/50 mt-1">{{ stat.label }}</p>
          </div>
        </div>

        <div class="bg-base-100 rounded-xl border border-base-200 mb-6">
          <div class="p-5 border-b border-base-200">
            <p class="text-xs font-medium text-base-content/40">CAMPAIGN BREAKDOWN</p>
          </div>
          <table class="w-full">
            <thead>
              <tr class="text-xs text-base-content/40 border-b border-base-200">
                <th class="text-left p-4 font-medium">CAMPAIGN</th>
                <th class="text-left p-4 font-medium">CLOSES</th>
                <th class="text-right p-4 font-medium">SUBMISSIONS</th>
                <th class="text-right p-4 font-medium">STATUS</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="campaign in campaigns" :key="campaign.name" class="border-b border-base-200 last:border-0">
                <td class="p-4 text-sm font-medium">{{ campaign.name }}</td>
                <td class="p-4 text-sm text-base-content/50">{{ campaign.closes }}</td>
                <td class="p-4 text-sm text-right">{{ campaign.submissions }}</td>
                <td class="p-4 text-right">
                  <AppBadge :variant="campaign.status.toLowerCase()">{{ campaign.status }}</AppBadge>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="bg-base-100 rounded-xl border border-base-200">
          <div class="p-5 border-b border-base-200 flex justify-between items-center">
            <p class="text-xs font-medium text-base-content/40">PENDING REVIEW</p>
            <span class="text-sm font-medium" style="color: #f59e0b">3 awaiting</span>
          </div>
          <div class="flex flex-col">
            <div v-for="dossier in pending" :key="dossier.title" class="p-4 border-b border-base-200 last:border-0 flex justify-between items-center">
              <div>
                <p class="text-sm font-medium">{{ dossier.title }}</p>
                <p class="text-xs text-base-content/50 mt-1">{{ dossier.author }} · {{ dossier.campaign }}</p>
              </div>
              <div class="flex items-center gap-4">
                <span class="text-sm font-medium">{{ dossier.budget }}</span>
                <AppBadge variant="pending">Pending</AppBadge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import AppSidebar from '../../components/layout/AppSidebar.vue'
import AppTopbar from '../../components/layout/AppTopbar.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import { useAuth } from '../../composables/useAuth'

const { logout } = useAuth()

const adminUser = {
  name: 'Jean-François Morea',
  role: 'Super Admin'
}

const links = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/dossiers', label: 'All Dossiers' },
  { to: '/admin/phases', label: 'Phase Management' },
]

const stats = [
  { value: '6', label: 'Total submissions' },
  { value: '2', label: 'Approved' },
  { value: '33%', label: 'Acceptance rate' },
  { value: '€365 000', label: 'Total budget' },
]

const campaigns = [
  { name: 'Digital Transformation 2025', closes: '31 Mar 2025', submissions: 24, status: 'Open' },
  { name: 'Innovation Fund Q1', closes: '28 Feb 2025', submissions: 18, status: 'Open' },
  { name: 'Green Initiative', closes: '15 Jan 2025', submissions: 41, status: 'Closed' },
  { name: 'HR Tech Modernization', closes: '31 Dec 2024', submissions: 35, status: 'Done' },
]

const pending = [
  { title: 'AI Analytics Dashboard', author: 'Thomas Dupont', campaign: 'Innovation Fund Q1', budget: '€28 000' },
  { title: 'ERP System Upgrade', author: 'Jean Moreau', campaign: 'Digital Transformation 2025', budget: '€85 000' },
  { title: 'Customer Portal Redesign', author: 'Pierre Dubois', campaign: 'Green Initiative', budget: '€55 000' },
]
</script>