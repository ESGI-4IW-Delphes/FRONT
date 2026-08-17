<template>
  <div class="min-h-screen bg-base-200 flex">
    <AppSidebar :links="links" :user="commissionUser" @logout="logout" />
    <main class="flex-1 flex flex-col">
      <AppTopbar title="Review Queue" :userName="commissionUser.name" />
      <div class="flex-1 p-8 flex gap-6">

        <div class="flex-1 flex flex-col gap-4">
          <button class="text-sm text-base-content/50 flex items-center gap-2 hover:text-base-content w-fit" @click="$router.push('/commission/dossiers')">
            ← Back to dossiers
          </button>

          <div class="bg-base-100 rounded-xl p-6 border border-base-200">
            <div class="flex justify-between items-start mb-1">
              <h1 class="text-xl font-medium">AI Analytics Dashboard</h1>
              <AppBadge variant="pending">Pending</AppBadge>
            </div>
            <p class="text-sm text-base-content/50">Innovation Fund Q1</p>
          </div>

          <div class="bg-base-100 rounded-xl p-6 border border-base-200">
            <p class="text-xs text-base-content/40 font-medium mb-3">SUBMITTED BY</p>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium text-white" style="background: #6495ed">TD</div>
              <div>
                <p class="font-medium text-sm">Thomas Dupont</p>
                <p class="text-xs text-base-content/50">Data & AI · Submitted 12 Jan 2025</p>
              </div>
            </div>
          </div>

          <div class="bg-base-100 rounded-xl p-6 border border-base-200">
            <p class="text-xs text-base-content/40 font-medium mb-3">PROJECT DESCRIPTION</p>
            <p class="text-sm text-base-content/80 leading-relaxed mb-4">
              This project aims to modernize the existing infrastructure by migrating legacy systems to a cloud-native architecture. The initiative will improve system reliability, reduce operational costs by approximately 30%, and enable faster feature delivery across all teams.
            </p>
            <p class="text-xs text-base-content/40 font-medium mb-3">STRATEGIC OBJECTIVES</p>
            <ul class="flex flex-col gap-2">
              <li v-for="obj in objectives" :key="obj" class="flex items-center gap-2 text-sm">
                <span style="color: #00C68D">✓</span> {{ obj }}
              </li>
            </ul>
          </div>

          <div class="bg-base-100 rounded-xl p-6 border border-base-200">
            <p class="text-xs text-base-content/40 font-medium mb-3">ATTACHMENTS</p>
            <div class="flex flex-col gap-2">
              <div v-for="file in attachments" :key="file" class="flex justify-between items-center text-sm p-2 rounded-lg bg-base-200">
                <span class="text-base-content/70">📄 {{ file }}</span>
                <span class="text-sm font-medium cursor-pointer" style="color: #6495ed">Download</span>
              </div>
            </div>
          </div>
        </div>

        <div class="w-72 flex flex-col gap-4">
          <div class="bg-base-100 rounded-xl p-6 border border-base-200">
            <p class="text-xs text-base-content/40 font-medium mb-3">BUDGET SUMMARY</p>
            <div class="flex flex-col gap-2 text-sm mb-4">
              <div class="flex justify-between"><span class="text-base-content/60">Requested</span><strong>€28 000</strong></div>
              <div class="flex justify-between"><span class="text-base-content/60">Campaign total</span><strong>€500 000</strong></div>
              <div class="flex justify-between"><span class="text-base-content/60">Remaining</span><strong style="color: #00C68D">€472 000</strong></div>
            </div>
            <div class="w-full h-1.5 bg-base-200 rounded-full">
              <div class="h-1.5 rounded-full" style="background: #00C68D; width: 5.6%"></div>
            </div>
            <p class="text-xs text-base-content/40 mt-1">5.6% of campaign budget</p>
          </div>

          <div class="bg-base-100 rounded-xl p-6 border border-base-200">
            <p class="text-xs text-base-content/40 font-medium mb-3">COMMISSION COMMENT</p>
            <textarea
              class="textarea w-full bg-base-200 border border-base-300 text-sm"
              rows="4"
              placeholder="Add a comment or justification for your decision..."
              v-model="comment"
            ></textarea>
          </div>

          <button
            class="btn w-full rounded-xl text-white font-medium"
            style="background: #00C68D; border: none"
            @click="approve"
          >✓ Approve dossier</button>

          <button
            class="btn w-full rounded-xl font-medium"
            style="color: #ef4444; background: white; border: 1px solid #fca5a5"
            @click="reject"
          >✗ Reject dossier</button>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppSidebar from '../../components/layout/AppSidebar.vue'
import AppTopbar from '../../components/layout/AppTopbar.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import { useAuth } from '../../composables/useAuth'

const router = useRouter()
const { logout } = useAuth()
const comment = ref('')

const commissionUser = {
  name: 'Marie Leclerc',
  role: 'Commission Member'
}

const links = [
  { to: '/commission', label: 'Review Queue' },
  { to: '/commission/dossiers', label: 'All Dossiers' },
]

const objectives = [
  'Reduce infrastructure costs by 30%',
  'Improve system uptime to 99.9% SLA',
  'Enable CI/CD deployment pipeline',
  'Support 3× current peak load capacity'
]

const attachments = ['project_brief.pdf', 'budget_estimate.xlsx', 'technical_specs.docx']

const approve = () => router.push('/commission/approved')
const reject = () => router.push('/commission/approved')
</script>