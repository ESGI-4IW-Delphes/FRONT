<template>
  <AppLayout title="Examen du dossier">
    <AppAsync :loading="loading" :error="error">
    <div v-if="dossier" class="flex gap-6">
      <div class="flex-1 flex flex-col gap-4">
        <button
          class="text-sm text-base-content/50 hover:text-base-content w-fit"
          @click="$router.push('/commission/dossiers')"
        >← Retour aux dossiers</button>

        <AppCard>
          <div class="flex justify-between items-start mb-1">
            <h1 class="text-xl font-medium">{{ dossier.title }}</h1>
            <AppBadge :variant="dossier.status">{{ statusLabels[dossier.status] }}</AppBadge>
          </div>
          <p class="text-sm text-base-content/50">{{ dossier.campaign_name }}</p>
        </AppCard>

        <AppCard title="Déposé par">
          <div class="flex items-center gap-3">
            <AppAvatar :name="authorName(dossier)" size="lg" />
            <div>
              <p class="font-medium text-sm">{{ authorName(dossier) }}</p>
              <p class="text-xs text-base-content/50">{{ dossier.author_email }} · Déposé le {{ formatDate(dossier.created_at) }}</p>
            </div>
          </div>
        </AppCard>

        <AppCard title="Description du projet">
          <p class="text-sm text-base-content/80 leading-relaxed mb-6">{{ dossier.content?.description || '—' }}</p>
          <p class="text-xs text-base-content/40 font-medium mb-3 uppercase">Objectifs stratégiques</p>
          <p class="text-sm text-base-content/80 whitespace-pre-wrap">{{ objectives || '—' }}</p>
        </AppCard>
      </div>

      <div class="w-72 flex flex-col gap-4">
        <AppCard title="Budget">
          <div class="flex flex-col gap-2 text-sm mb-4">
            <div class="flex justify-between">
              <span class="text-base-content/60">Demandé</span>
              <strong>{{ formatEuro(dossier.budget_requested) }}</strong>
            </div>
            <div class="flex justify-between">
              <span class="text-base-content/60">Budget de la campagne</span>
              <strong>{{ formatEuro(campaign.budget_total) }}</strong>
            </div>
          </div>
          <template v-if="share !== null">
            <progress class="progress progress-primary w-full" :value="share" max="100"></progress>
            <p class="text-xs text-base-content/40 mt-1">{{ share }} % du budget de la campagne</p>
          </template>
        </AppCard>

        <template v-if="dossier.status === 'pending'">
          <p class="text-sm text-warning">Mode démonstration : aucune décision ni aucun commentaire ne sera enregistré.</p>
          <AppCard title="Commentaire de la commission">
            <textarea
              class="textarea w-full bg-base-200 border border-base-300 text-sm"
              rows="4"
              placeholder="Ajoutez un commentaire ou une justification…"
              v-model="comment"
            ></textarea>
          </AppCard>
          <AppButton variant="success" :fullWidth="true" @click="decide('approved')">✓ Approuver le dossier</AppButton>
          <AppButton variant="danger" :fullWidth="true" @click="decide('rejected')">✗ Refuser le dossier</AppButton>
        </template>
        <p v-else class="text-sm text-base-content/50 text-center">
          Ce dossier a déjà reçu une décision.
        </p>
      </div>
    </div>

    <p v-else class="text-sm text-base-content/50">Dossier introuvable.</p>
    </AppAsync>
  </AppLayout>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppCard from '../../components/ui/AppCard.vue'
import AppAvatar from '../../components/ui/AppAvatar.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppAsync from '../../components/ui/AppAsync.vue'
import { statusLabels } from '../../config/labels'
import { authorName, formatDate, formatEuro } from '../../utils/format'
import { useApi } from '../../composables/useApi'

const route = useRoute()
const router = useRouter()
const api = useApi()
const comment = ref('')
const dossier = ref(null)
const campaign = ref(null)
const loading = ref(true)
const error = ref('')

watch(() => route.params.id, async (id, _, onCleanup) => {
  let active = true
  onCleanup(() => { active = false })
  loading.value = true
  error.value = ''
  dossier.value = null
  campaign.value = null
  comment.value = ''
  try {
    const [result, campaigns] = await Promise.all([
      api.get(`/dossiers/${id}`),
      api.get('/campaigns'),
    ])
    const match = campaigns.find(c => c.id === result.campaign_id)
    if (!match) throw new Error('Campagne du dossier introuvable')
    if (active) {
      dossier.value = result
      campaign.value = match
    }
  } catch (err) {
    if (active) error.value = err.message
  } finally {
    if (active) loading.value = false
  }
}, { immediate: true })

const objectives = computed(() => {
  const value = dossier.value?.content?.objectives
  return Array.isArray(value) ? value.join(', ') : value
})

const share = computed(() => {
  const budget = Number(campaign.value?.budget_total)
  return budget > 0 ? Math.round((Number(dossier.value.budget_requested) / budget) * 1000) / 10 : null
})

const decide = (decision) =>
  router.push({ path: '/commission/approved', query: { decision } })
</script>
