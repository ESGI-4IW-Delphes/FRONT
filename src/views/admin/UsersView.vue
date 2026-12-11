<template>
  <AppLayout title="Utilisateurs">
    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-2">
      <div>
        <h1 class="text-2xl font-medium">Utilisateurs</h1>
        <p class="text-sm text-base-content/50 mt-1">{{ users.length }} comptes</p>
      </div>
      <AppButton @click="openInvite">+ Inviter un utilisateur</AppButton>
    </div>
    <p class="text-xs text-base-content/40 mb-6">
      Les changements de rôle et les suspensions s'appliquent à la prochaine connexion
      (un jeton déjà émis reste valable jusqu'à 8 h).
    </p>

    <p v-if="actionError" class="text-sm text-error mb-4">{{ actionError }}</p>

    <AppAsync :loading="loading" :error="error">
      <div class="bg-base-100 rounded-xl border border-base-300 overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="text-xs text-base-content/40 border-b border-base-300">
              <th class="text-left p-3 sm:p-4 font-medium">UTILISATEUR</th>
              <th class="text-left p-3 sm:p-4 font-medium">RÔLE</th>
              <th class="text-left p-3 sm:p-4 font-medium hidden sm:table-cell">STATUT</th>
              <th class="p-3 sm:p-4"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in users" :key="user.id" class="border-b border-base-300 last:border-0">
              <td class="p-3 sm:p-4">
                <div class="flex items-center gap-3">
                  <div class="hidden sm:block">
                    <AppAvatar :name="`${user.first_name} ${user.last_name}`" />
                  </div>
                  <div class="min-w-0">
                    <p class="text-sm font-medium">{{ user.first_name }} {{ user.last_name }}</p>
                    <p class="text-xs text-base-content/50 break-all">{{ user.email }}</p>
                    <div class="mt-1 sm:hidden">
                      <AppBadge :variant="user.status">{{ userStatusLabels[user.status] }}</AppBadge>
                    </div>
                  </div>
                </div>
              </td>
              <td class="p-3 sm:p-4">
                <select
                  class="select select-sm bg-base-200 border border-base-300"
                  :value="user.role"
                  :disabled="isSelf(user)"
                  @change="changeRole(user, $event.target.value)"
                >
                  <option v-for="(label, value) in roleLabels" :key="value" :value="value">{{ label }}</option>
                </select>
              </td>
              <td class="p-3 sm:p-4 hidden sm:table-cell">
                <AppBadge :variant="user.status">{{ userStatusLabels[user.status] }}</AppBadge>
              </td>
              <td class="p-3 sm:p-4 text-right whitespace-nowrap">
                <AppButton
                  v-if="user.status === 'active' && !isSelf(user)"
                  variant="outline"
                  size="sm"
                  @click="setStatus(user, 'suspended')"
                >Suspendre</AppButton>
                <AppButton
                  v-else-if="user.status === 'suspended'"
                  variant="outline"
                  size="sm"
                  @click="setStatus(user, 'active')"
                >Réactiver</AppButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </AppAsync>

    <AppModal v-model="showInvite">
      <template #title>{{ inviteLink ? 'Invitation créée' : 'Inviter un utilisateur' }}</template>

      <div v-if="inviteLink" class="flex flex-col gap-3">
        <p>Aucun e-mail n'est envoyé : transmettez ce lien à la personne invitée.</p>
        <input class="input w-full bg-base-200 border border-base-300 text-xs" :value="inviteLink" readonly />
      </div>
      <div v-else class="flex flex-col gap-4">
        <AppInput label="Adresse e-mail" type="email" :required="true" v-model="invite.email" />
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AppInput label="Prénom" :required="true" v-model="invite.firstName" />
          <AppInput label="Nom" :required="true" v-model="invite.lastName" />
        </div>
        <AppSelect label="Rôle" placeholder="Choisir un rôle" :options="roleOptions" v-model="invite.role" />
        <p v-if="inviteError" class="text-error">{{ inviteError }}</p>
      </div>

      <template #actions>
        <template v-if="inviteLink">
          <AppButton variant="ghost" @click="showInvite = false">Fermer</AppButton>
          <AppButton @click="copyLink">{{ copied ? 'Copié ✓' : 'Copier le lien' }}</AppButton>
        </template>
        <template v-else>
          <AppButton variant="ghost" @click="showInvite = false">Annuler</AppButton>
          <AppButton :loading="inviting" @click="sendInvite">Inviter</AppButton>
        </template>
      </template>
    </AppModal>
  </AppLayout>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import AppLayout from '../../components/layout/AppLayout.vue'
import AppAsync from '../../components/ui/AppAsync.vue'
import AppAvatar from '../../components/ui/AppAvatar.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppInput from '../../components/ui/AppInput.vue'
import AppModal from '../../components/ui/AppModal.vue'
import AppSelect from '../../components/ui/AppSelect.vue'
import { roleLabels, userStatusLabels } from '../../config/labels'
import { useApi } from '../../composables/useApi'
import { useLoader } from '../../composables/useLoader'
import { useAuthStore } from '../../stores/auth'

const api = useApi()
const auth = useAuthStore()

const { data: users, loading, error, load } = useLoader(() => api.get('/users'), [])
onMounted(load)

const actionError = ref('')
const isSelf = (user) => user.id === auth.user?.id

const roleOptions = Object.entries(roleLabels).map(([value, label]) => ({ value, label }))

const changeRole = async (user, role) => {
  actionError.value = ''
  try {
    const updated = await api.patch(`/users/${user.id}/role`, { role })
    user.role = updated.role
  } catch (err) {
    actionError.value = err.message
    await load()
  }
}

const setStatus = async (user, status) => {
  actionError.value = ''
  try {
    const updated = await api.patch(`/users/${user.id}/status`, { status })
    user.status = updated.status
  } catch (err) {
    actionError.value = err.message
  }
}

const showInvite = ref(false)
const inviteLink = ref('')
const inviteError = ref('')
const inviting = ref(false)
const copied = ref(false)
const invite = reactive({ email: '', firstName: '', lastName: '', role: 'employee' })

const openInvite = () => {
  Object.assign(invite, { email: '', firstName: '', lastName: '', role: 'employee' })
  inviteLink.value = ''
  inviteError.value = ''
  copied.value = false
  showInvite.value = true
}

const sendInvite = async () => {
  if (!invite.email.includes('@') || !invite.firstName || !invite.lastName) {
    inviteError.value = 'Renseignez un e-mail valide, un prénom et un nom.'
    return
  }
  inviting.value = true
  inviteError.value = ''
  try {
    const created = await api.post('/users/invite', { ...invite })
    inviteLink.value = `${window.location.origin}/invitation/${created.inviteToken}`
    await load()
  } catch (err) {
    inviteError.value = err.message
  } finally {
    inviting.value = false
  }
}

const copyLink = async () => {
  await navigator.clipboard.writeText(inviteLink.value)
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}
</script>