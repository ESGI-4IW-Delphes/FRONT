<template>
  <AppLayout title="Examen du dossier" :links="commissionLinks">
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
          <p class="text-sm text-base-content/50">{{ dossier.campaign }}</p>
        </AppCard>

        <AppCard title="Déposé par">
          <div class="flex items-center gap-3">
            <AppAvatar :name="dossier.employee" size="lg" />
            <div>
              <p class="font-medium text-sm">{{ dossier.employee }}</p>
              <p class="text-xs text-base-content/50">{{ dossier.department }} · Déposé le {{ dossier.date }}</p>
            </div>
          </div>
        </AppCard>

        <AppCard title="Description du projet">
          <p class="text-sm text-base-content/80 leading-relaxed mb-6">{{ dossier.description }}</p>
          <p class="text-xs text-base-content/40 font-medium mb-3 uppercase">Objectifs stratégiques</p>
          <ul class="flex flex-col gap-2">
            <li v-for="objective in dossier.objectives" :key="objective" class="flex items-center gap-2 text-sm">
              <span class="text-success">✓</span> {{ objective }}
            </li>
          </ul>
        </AppCard>
      </div>

      <div class="w-72 flex flex-col gap-4">
        <AppCard title="Budget">
          <div class="flex flex-col gap-2 text-sm mb-4">
            <div class="flex justify-between">
              <span class="text-base-content/60">Demandé</span>
              <strong>{{ formatEuro(dossier.budget) }}</strong>
            </div>
            <div class="flex justify-between">
              <span class="text-base-content/60">Budget de la campagne</span>
              <strong>{{ formatEuro(campaignBudget) }}</strong>
            </div>
          </div>
          <progress class="progress progress-primary w-full" :value="share" max="100"></progress>
          <p class="text-xs text-base-content/40 mt-1">{{ share }} % du budget de la campagne</p>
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
  </AppLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppCard from '../../components/ui/AppCard.vue'
import AppAvatar from '../../components/ui/AppAvatar.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import AppButton from '../../components/ui/AppButton.vue'
import { commissionLinks } from '../../config/navigation'
import { statusLabels } from '../../config/labels'
import { formatEuro } from '../../utils/format'
import { dossiers } from '../../mocks/dossiers'

const route = useRoute()
const router = useRouter()
const comment = ref('')

const campaignBudget = 500000

const dossier = computed(() =>
  dossiers.find(d => d.id === Number(route.params.id))
)

const share = computed(() =>
  Math.round((dossier.value.budget / campaignBudget) * 1000) / 10
)

const decide = (decision) =>
  router.push({ path: '/commission/approved', query: { decision } })
</script>
