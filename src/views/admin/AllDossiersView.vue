<template>
  <div class="min-h-screen bg-base-200 flex">
    <AppSidebar :links="links" :user="adminUser" :dark="true" @logout="logout" />
    <main class="flex-1 flex flex-col">
      <AppTopbar title="All Dossiers" :userName="adminUser.name" :dark="true" />
      <div class="flex-1 p-8">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h1 class="text-2xl font-medium">All Dossiers</h1>
            <p class="text-sm text-base-content/50 mt-1">{{ filteredDossiers.length }} dossiers</p>
          </div>
        </div>

        <div class="bg-base-100 rounded-xl border border-base-200">
          <div class="p-4 border-b border-base-200">
            <input
              type="text"
              placeholder="Search by title or employee..."
              class="input w-full bg-base-200 border border-base-300 text-sm"
              v-model="search"
            />
          </div>
          <table class="w-full">
            <thead>
              <tr class="text-xs text-base-content/40 border-b border-base-200">
                <th class="text-left p-4 font-medium">EMPLOYEE</th>
                <th class="text-left p-4 font-medium">CAMPAIGN</th>
                <th class="text-left p-4 font-medium">PROJECT</th>
                <th class="text-right p-4 font-medium">BUDGET</th>
                <th class="text-right p-4 font-medium">STATUS</th>
                <th class="text-right p-4 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="dossier in filteredDossiers"
                :key="dossier.title"
                class="border-b border-base-200 last:border-0 hover:bg-base-200 cursor-pointer"
                @click="$router.push(`/commission/dossiers/${dossier.id}`)"
              >
                <td class="p-4">
                  <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium text-white" style="background: #6495ed">
                      {{ dossier.initials }}
                    </div>
                    <div>
                      <p class="text-sm font-medium">{{ dossier.employee }}</p>
                      <p class="text-xs text-base-content/50">{{ dossier.department }}</p>
                    </div>
                  </div>
                </td>
                <td class="p-4 text-sm text-base-content/50">{{ dossier.campaign }}</td>
                <td class="p-4 text-sm font-medium">{{ dossier.title }}</td>
                <td class="p-4 text-sm text-right font-medium">{{ dossier.budget }}</td>
                <td class="p-4 text-right">
                  <AppBadge :variant="dossier.status.toLowerCase()">{{ dossier.status }}</AppBadge>
                </td>
                <td class="p-4 text-right text-sm" style="color: #6495ed">👁 Review</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import AppSidebar from '../../components/layout/AppSidebar.vue'
import AppTopbar from '../../components/layout/AppTopbar.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import { useAuth } from '../../composables/useAuth'

const { logout } = useAuth()
const search = ref('')

const adminUser = {
  name: 'Jean-François Morea',
  role: 'Super Admin'
}

const links = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/dossiers', label: 'All Dossiers' },
  { to: '/admin/phases', label: 'Phase Management' },
]

const dossiers = [
  { id: 1, employee: 'Sophie Martin', department: 'Technology', initials: 'SM', campaign: 'Digital Transformation 2025', title: 'Cloud Migration Phase 2', budget: '€45 000', status: 'Approved' },
  { id: 2, employee: 'Thomas Dupont', department: 'Data & AI', initials: 'TD', campaign: 'Innovation Fund Q1', title: 'AI Analytics Dashboard', budget: '€28 000', status: 'Pending' },
  { id: 3, employee: 'Marie Leclerc', department: 'Facilities', initials: 'ML', campaign: 'Green Initiative', title: 'Solar Panel Installation', budget: '€120 000', status: 'Rejected' },
  { id: 4, employee: 'Jean Moreau', department: 'Operations', initials: 'JM', campaign: 'Digital Transformation 2025', title: 'ERP System Upgrade', budget: '€85 000', status: 'Pending' },
  { id: 5, employee: 'Claire Bernard', department: 'Human Resources', initials: 'CB', campaign: 'Innovation Fund Q1', title: 'Remote Work Infrastructure', budget: '€32 000', status: 'Approved' },
  { id: 6, employee: 'Pierre Dubois', department: 'Marketing', initials: 'PD', campaign: 'Green Initiative', title: 'Customer Portal Redesign', budget: '€55 000', status: 'Pending' },
]

const filteredDossiers = computed(() =>
  dossiers.filter(d =>
    d.title.toLowerCase().includes(search.value.toLowerCase()) ||
    d.employee.toLowerCase().includes(search.value.toLowerCase())
  )
)
</script>