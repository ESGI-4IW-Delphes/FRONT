<template>
  <div class="min-h-screen bg-base-200 flex">
    <AppSidebar
      :links="links"
      :user="user"
      @logout="logout"
    />
    <main class="flex-1 flex flex-col bg-base-100">
      <AppTopbar title="Dashboard" :userName="user.name" />
      <div class="flex-1 p-8">
        <h1 class="text-2xl font-medium mb-1">Welcome back, {{ user.name.split(' ')[0] }}</h1>
        <p class="text-sm text-base-content/50 mb-6">Here are the currently active campaigns.</p>

        <AppButton @click="$router.push('/new-request')" class="mb-8">
          + Submit a project request
        </AppButton>

        <p class="text-xs font-medium text-base-content/40 mb-3">CAMPAIGNS</p>
        <div class="flex flex-col gap-3">
          <div
            v-for="campaign in campaigns"
            :key="campaign.name"
            class="bg-base-100 rounded-xl p-4 flex items-center gap-4 border border-base-200 hover:border-base-300 cursor-pointer"
          >
            <div class="w-10 h-10 rounded-lg flex items-center justify-center text-lg" style="background: #eef2ff">💼</div>
            <div class="flex-1">
              <p class="text-sm font-medium">{{ campaign.name }}</p>
              <p class="text-xs text-base-content/50 mt-0.5">📅 Closes {{ campaign.closes }} · {{ campaign.submissions }} submissions</p>
            </div>
            <AppBadge :variant="campaign.status.toLowerCase()">{{ campaign.status }}</AppBadge>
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

const campaigns = [
  { name: 'Digital Transformation 2025', closes: '31 Mar 2025', submissions: 24, status: 'Open' },
  { name: 'Innovation Fund Q1', closes: '28 Feb 2025', submissions: 18, status: 'Open' },
  { name: 'Green Initiative', closes: '15 Jan 2025', submissions: 41, status: 'Closed' },
  { name: 'HR Tech Modernization', closes: '31 Dec 2024', submissions: 35, status: 'Done' },
]
</script>