import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { homeByRole } from '../config/navigation'

const employee = ['employee', 'manager']
const commission = ['commission', 'admin']
const admin = ['admin']

const DEFAULT_TITLE = 'Kairos – Gestion des demandes de projet'
const DEFAULT_DESCRIPTION =
  'Kairos est la plateforme interne pour déposer, suivre et valider les demandes de projet de votre entreprise.'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/login' },
    {
      path: '/login',
      component: () => import('../views/auth/LoginView.vue'),
      meta: {
        title: 'Connexion – Kairos',
        description: 'Connectez-vous à Kairos pour déposer et suivre vos demandes de projet.'
      }
    },
    {
      path: '/invitation/:token',
      component: () => import('../views/auth/AcceptInviteView.vue'),
      meta: {
        public: true,
        title: 'Activer mon compte – Kairos',
        description: 'Choisissez votre mot de passe pour activer votre compte Kairos.'
      }
    },

    {
      path: '/dashboard',
      component: () => import('../views/employee/DashboardView.vue'),
      meta: {
        roles: employee,
        title: 'Tableau de bord – Kairos',
        description: 'Suivez vos demandes de projet et les campagnes en cours.'
      }
    },
    {
      path: '/new-request',
      component: () => import('../views/employee/NewRequestView.vue'),
      meta: {
        roles: employee,
        title: 'Nouvelle demande – Kairos',
        description: 'Déposez une demande de projet dans une campagne ouverte, en quatre étapes.'
      }
    },
    {
      path: '/my-requests',
      component: () => import('../views/employee/MyRequestsView.vue'),
      meta: {
        roles: employee,
        title: 'Mes demandes – Kairos',
        description: "Consultez l'état de toutes vos demandes de projet : en attente, approuvées ou rejetées."
      }
    },
    {
      path: '/confirmation',
      component: () => import('../views/employee/ConfirmationView.vue'),
      meta: {
        roles: employee,
        title: 'Demande envoyée – Kairos',
        description: 'Votre demande de projet a bien été enregistrée.'
      }
    },

    {
      path: '/commission',
      component: () => import('../views/commission/CommissionView.vue'),
      meta: {
        roles: commission,
        title: "File d'examen – Kairos",
        description: "Examinez les dossiers en attente d'une décision de la commission."
      }
    },
    {
      path: '/commission/dossiers',
      component: () => import('../views/commission/AllDossiersCommissionView.vue'),
      meta: {
        roles: commission,
        title: 'Tous les dossiers – Commission Kairos',
        description: 'Parcourez et filtrez tous les dossiers déposés pendant les campagnes.'
      }
    },
    {
      path: '/commission/dossiers/:id',
      component: () => import('../views/commission/DossierDetailView.vue'),
      meta: {
        roles: commission,
        title: "Détail d'un dossier – Kairos",
        description: 'Lisez un dossier, laissez un commentaire, puis approuvez ou rejetez la demande.'
      }
    },
    {
      path: '/commission/approved',
      component: () => import('../views/commission/ApprovedView.vue'),
      meta: {
        roles: commission,
        title: 'Dossiers approuvés – Kairos',
        description: 'Liste des demandes de projet approuvées par la commission.'
      }
    },

    {
      path: '/admin',
      component: () => import('../views/admin/AdminDashboardView.vue'),
      meta: {
        roles: admin,
        title: "Vue d'ensemble – Administration Kairos",
        description: "Statistiques des campagnes, taux d'acceptation et budget total demandé."
      }
    },
    {
      path: '/admin/dossiers',
      component: () => import('../views/admin/AllDossiersView.vue'),
      meta: {
        roles: admin,
        title: 'Tous les dossiers – Administration Kairos',
        description: 'Consultez tous les dossiers de toutes les campagnes, avec leur statut.'
      }
    },
    {
      path: '/admin/phases',
      component: () => import('../views/admin/PhaseManagementView.vue'),
      meta: {
        roles: admin,
        title: 'Phases des campagnes – Administration Kairos',
        description: "Créez des campagnes et faites passer chacune de l'ouverture à la clôture."
      }
    },
    {
      path: '/admin/users',
      component: () => import('../views/admin/UsersView.vue'),
      meta: {
        roles: admin,
        title: 'Utilisateurs – Administration Kairos',
        description: 'Invitez des utilisateurs, changez leurs rôles et suspendez des comptes.'
      }
    }
  ]
})

router.beforeEach(async (to) => {
  if (to.meta.public) return true

  const auth = useAuthStore()

  if (to.path === '/login' && to.query.error && !auth.user) return true

  if (auth.token && !auth.user) {
    try {
      await auth.fetchUser()
    } catch (err) {
      if (err.status === 401) auth.logout()
      return { path: '/login', query: { error: err.message } }
    }
  }

  if (auth.isAuthenticated && !homeByRole[auth.role]) {
    auth.logout()
    return { path: '/login', query: { error: 'Rôle utilisateur inconnu' } }
  }

  if (to.path === '/login') {
    return auth.isAuthenticated ? homeByRole[auth.role] : true
  }
  if (!auth.isAuthenticated) return '/login'

  const allowed = to.meta.roles
  if (allowed && !allowed.includes(auth.role)) return homeByRole[auth.role]
})

// Après chaque changement de page : titre et description propres à la page
router.afterEach((to) => {
  document.title = to.meta.title ?? DEFAULT_TITLE

  let tag = document.querySelector('meta[name="description"]')
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('name', 'description')
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', to.meta.description ?? DEFAULT_DESCRIPTION)
})

export default router