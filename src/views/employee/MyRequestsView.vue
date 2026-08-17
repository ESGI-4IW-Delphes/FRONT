<template>
  <div class="min-h-screen bg-base-200 flex">
    <AppSidebar :links="links" :user="user" @logout="logout" />
    <main class="flex-1 flex flex-col">
      <AppTopbar title="My Requests" :userName="user.name" />
      <div class="flex-1 p-8">
        <div class="flex justify-between items-start mb-6">
          <div>
            <h1 class="text-2xl font-medium">My Requests</h1>
            <p class="text-sm text-base-content/50 mt-1">{{ requests.length }} total submissions</p>
          </div>
          <AppButton @click="$router.push('/new-request')">+ New request</AppButton>
        </div>

        <div class="flex flex-col gap-3">
          <div
            v-for="request in requests"
            :key="request.id"
            class="bg-base-100 rounded-xl p-4 flex justify-between items-center border border-base-200"
          >
            <div>
              <p class="font-medium text-sm">{{ request.title }}</p>
              <p class="text-xs text-base-content/50 mt-1">
                {{ request.campaign }} · {{ request.date }} · <strong>{{ request.budget }}</strong>
              </p>
            </div>
            <AppBadge :variant="request.status.toLowerCase()">{{ request.status }}</AppBadge>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import AppSidebar from '../../components/layout/AppSidebar.vue'
import AppTopbar from '../../components/layout/AppTopbar.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import { useAuth } from '../../composables/useAuth'

const { user, logout } = useAuth()

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/new-request', label: '+ New Request' },
  { to: '/my-requests', label: 'My Requests' },
]

const requests = [
  { id: 1, title: 'Cloud Migration Phase 2', campaign: 'Digital Transformation 2025', date: '08 Jan 2025', budget: '€45 000', status: 'Approved' },
  { id: 2, title: 'AI-Powered Analytics Dashboard', campaign: 'Innovation Fund Q1', date: '12 Jan 2025', budget: '€28 000', status: 'Pending' },
  { id: 3, title: 'Solar Panel Installation', campaign: 'Green Initiative', date: '03 Jan 2025', budget: '€120 000', status: 'Rejected' },
]
</script>