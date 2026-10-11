<template>
  <AppLayout title="À examiner" :links="commissionLinks">
    <div class="min-h-[60vh] flex items-center justify-center">
      <div class="text-center">
        <div
          class="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
          :class="approved ? 'bg-success/15 text-success' : 'bg-error/15 text-error'"
        >
          <span class="text-2xl">{{ approved ? '✓' : '✗' }}</span>
        </div>
        <h1 class="text-xl font-medium mb-2">{{ approved ? 'Approbation simulée' : 'Refus simulé' }}</h1>
        <p class="text-sm text-base-content/50 mb-8">
          Aucune décision ni aucun commentaire n'a été enregistré.
        </p>
        <AppButton @click="$router.push('/commission')">Retour aux dossiers à examiner</AppButton>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppButton from '../../components/ui/AppButton.vue'
import { commissionLinks } from '../../config/navigation'

const route = useRoute()
const approved = computed(() => route.query.decision !== 'rejected')
</script>
