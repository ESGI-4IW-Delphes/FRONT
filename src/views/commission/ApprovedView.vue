<template>
  <AppLayout title="À examiner">
    <SuccessBurst v-if="confirmed" :target="check" :palette="palette" />
    <div class="min-h-[60vh] flex items-center justify-center relative z-20">
      <div class="text-center">
        <div
          v-if="confirmed"
          ref="check"
          class="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
          :class="approved ? 'bg-success/15 text-success' : 'bg-error/15 text-error'"
        >
          <span class="text-2xl">{{ approved ? '✓' : '✗' }}</span>
        </div>
        <h1 v-if="confirmed" class="text-xl font-medium mb-2">{{ approved ? 'Dossier approuvé' : 'Dossier refusé' }}</h1>
        <p v-if="confirmed" class="text-sm text-base-content/50 mb-8">
          Votre décision a été enregistrée.
        </p>
        <p v-else class="text-sm text-base-content/50 mb-8">Aucune décision confirmée sur cette page.</p>
        <AppButton @click="$router.push('/commission')">Retour aux dossiers à examiner</AppButton>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppButton from '../../components/ui/AppButton.vue'
import SuccessBurst from '../../components/ui/SuccessBurst.vue'

const route = useRoute()
const check = ref(null)
const approved = computed(() => route.query.decision === 'approved')
// Une approbation éclate en couleurs vives, un refus reste sobre (rouge et gris)
const palette = computed(() =>
  approved.value ? ['#38bdf8', '#f5b544', '#a78bfa', '#4ade80'] : ['#f87171', '#94a3b8', '#64748b']
)
const confirmed = computed(() =>
  ['approved', 'rejected'].includes(route.query.decision) &&
  window.history.state?.decisionRecorded === route.query.decision
)
</script>