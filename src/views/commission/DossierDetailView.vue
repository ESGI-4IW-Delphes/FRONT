<template>
  <AppLayout title="Examen du dossier">
    <button
      class="text-sm text-base-content/50 hover:text-base-content w-fit mb-4"
      @click="$router.back()"
    >← Retour</button>

    <AppAsync :loading="loading" :error="error">
      <div v-if="dossier" class="flex gap-6">
        <div class="flex-1 flex flex-col gap-4">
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
                <p class="text-xs text-base-content/50">
                  {{ dossier.author_email }} · Déposé le {{ formatDate(dossier.created_at) }}
                </p>
              </div>
            </div>
          </AppCard>

          <AppCard title="Description du projet">
            <p class="text-sm text-base-content/80 leading-relaxed whitespace-pre-line">
              {{ content.description || '—' }}
            </p>
            <template v-if="content.objectives">
              <p class="text-xs text-base-content/40 font-medium mt-6 mb-3 uppercase">Objectifs stratégiques</p>
              <p class="text-sm text-base-content/80 whitespace-pre-line">{{ content.objectives }}</p>
            </template>
            <template v-if="content.timeline">
              <p class="text-xs text-base-content/40 font-medium mt-6 mb-3 uppercase">Échéance</p>
              <p class="text-sm text-base-content/80">{{ content.timeline }}</p>
            </template>
          </AppCard>

          <AppCard title="Commentaires">
            <p v-if="!comments.length" class="text-sm text-base-content/50">Aucun commentaire pour l'instant.</p>
            <div
              v-for="item in comments"
              :key="item.id"
              class="border-b border-base-300 last:border-0 py-3 first:pt-0 last:pb-0"
            >
              <p class="text-sm whitespace-pre-line">{{ item.body }}</p>
              <p class="text-xs text-base-content/40 mt-1">Commission / administration · {{ formatDate(item.created_at) }}</p>
            </div>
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
            <AppCard title="Commentaire (facultatif)">
              <textarea
                class="textarea w-full bg-base-200 border border-base-300 text-sm"
                rows="4"
                placeholder="Justifiez votre décision…"
                v-model="comment"
              ></textarea>
            </AppCard>
            <p v-if="decideError" role="alert" class="text-sm text-error">{{ decideError }}</p>
            <AppButton variant="success" :fullWidth="true" :loading="deciding" @click="decide('approved')">
              ✓ Approuver le dossier
            </AppButton>
            <AppButton variant="danger" :fullWidth="true" :loading="deciding" @click="decide('rejected')">
              ✗ Refuser le dossier
            </AppButton>
          </template>
          <template v-else>
            <p class="text-sm text-base-content/50 text-center">
              Décision enregistrée le {{ formatDate(dossier.decided_at) }}.
            </p>
            <p v-if="decideError" role="alert" class="text-sm text-error">{{ decideError }}</p>
            <div v-if="unsentComment" class="text-sm">
              <p class="text-base-content/50">Commentaire dont l'envoi n'a pas été confirmé :</p>
              <p class="whitespace-pre-line">{{ unsentComment }}</p>
            </div>
          </template>
        </div>
      </div>
    </AppAsync>
  </AppLayout>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppAsync from '../../components/ui/AppAsync.vue'
import AppCard from '../../components/ui/AppCard.vue'
import AppAvatar from '../../components/ui/AppAvatar.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import AppButton from '../../components/ui/AppButton.vue'
import { statusLabels } from '../../config/labels'
import { formatDate, formatEuro, authorName } from '../../utils/format'
import { useApi } from '../../composables/useApi'

const route = useRoute()
const router = useRouter()
const api = useApi()
const dossier = ref(null)
const campaign = ref(null)
const comments = ref([])
const loading = ref(true)
const error = ref('')
const comment = ref('')
const deciding = ref(false)
const decideError = ref('')
const unsentComment = ref('')

watch(() => route.params.id, async (id, _, onCleanup) => {
  let active = true
  onCleanup(() => { active = false })
  loading.value = true
  error.value = ''
  dossier.value = null
  campaign.value = null
  comments.value = []
  comment.value = ''
  decideError.value = ''
  unsentComment.value = ''
  try {
    const [result, campaigns, resultComments] = await Promise.all([
      api.get(`/dossiers/${id}`),
      api.get('/campaigns'),
      api.get(`/dossiers/${id}/comments`),
    ])
    const match = campaigns.find(c => c.id === result.campaign_id)
    if (!match) throw new Error('Campagne du dossier introuvable')
    if (active) {
      dossier.value = result
      campaign.value = match
      comments.value = resultComments
    }
  } catch (err) {
    if (active) error.value = err.message
  } finally {
    if (active) loading.value = false
  }
}, { immediate: true })

const content = computed(() => dossier.value?.content ?? {})
const share = computed(() => {
  const budget = Number(campaign.value?.budget_total)
  return budget > 0 ? Math.round((Number(dossier.value.budget_requested) / budget) * 1000) / 10 : null
})

const decide = async (decision) => {
  if (deciding.value || !dossier.value) return
  const selectedDossier = dossier.value
  const id = selectedDossier.id
  const body = comment.value.trim()
  deciding.value = true
  decideError.value = ''

  try {
    const updated = await api.patch(`/dossiers/${id}/decision`, { decision })

    if (body) {
      try {
        await api.post(`/dossiers/${id}/comments`, { body })
      } catch (err) {
        Object.assign(selectedDossier, updated)
        if (dossier.value === selectedDossier) {
          unsentComment.value = body
          decideError.value = `Décision enregistrée, mais l'envoi du commentaire n'a pas pu être confirmé (${err.message}).`
        }
        return
      }
    }

    Object.assign(selectedDossier, updated)
    if (dossier.value === selectedDossier) {
      await router.push({
        path: '/commission/approved',
        query: { decision },
        state: { decisionRecorded: decision },
      })
    }
  } catch (err) {
    if (dossier.value === selectedDossier) {
      decideError.value = err.status === 0
        ? "Impossible de confirmer la décision. Rechargez le dossier pour vérifier son état."
        : err.message
    }
  } finally {
    deciding.value = false
  }
}
</script>
