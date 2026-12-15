<template>
  <AppLayout title="Nouvelle demande">
    <SuccessBurst :target="check" />
    <div class="min-h-[60vh] flex items-center justify-center relative z-20">
      <div class="text-center">
        <div ref="check" class="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 bg-base-100 text-success ring-8 ring-success/15">
          <span class="text-2xl">✓</span>
        </div>
        <h1 class="text-xl font-medium mb-2">Demande envoyée</h1>
        <p class="text-sm text-base-content/50 mb-8">
          Votre demande de projet a bien été envoyée et attend l'examen de la commission.
        </p>
        <div class="flex gap-3 justify-center">
          <AppButton @click="$router.push('/my-requests')">Voir mes demandes</AppButton>
          <AppButton variant="outline" @click="$router.push('/new-request')">Nouvelle demande</AppButton>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref } from 'vue'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppButton from '../../components/ui/AppButton.vue'
import SuccessBurst from '../../components/ui/SuccessBurst.vue'

const check = ref(null)
</script>