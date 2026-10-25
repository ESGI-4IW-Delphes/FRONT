import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { homeByRole } from '../config/navigation'

const employee = ['employee', 'manager']
const commission = ['commission', 'admin']
const admin = ['admin']

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/login', component: () => import('../views/auth/LoginView.vue') },
    { path: '/invitation/:token', component: () => import('../views/auth/AcceptInviteView.vue'), meta: { public: true } },

    { path: '/dashboard', component: () => import('../views/employee/DashboardView.vue'), meta: { roles: employee } },
    { path: '/new-request', component: () => import('../views/employee/NewRequestView.vue'), meta: { roles: employee } },
    { path: '/my-requests', component: () => import('../views/employee/MyRequestsView.vue'), meta: { roles: employee } },
    { path: '/confirmation', component: () => import('../views/employee/ConfirmationView.vue'), meta: { roles: employee } },

    { path: '/commission', component: () => import('../views/commission/CommissionView.vue'), meta: { roles: commission } },
    { path: '/commission/dossiers', component: () => import('../views/commission/AllDossiersCommissionView.vue'), meta: { roles: commission } },
    { path: '/commission/dossiers/:id', component: () => import('../views/commission/DossierDetailView.vue'), meta: { roles: commission } },
    { path: '/commission/approved', component: () => import('../views/commission/ApprovedView.vue'), meta: { roles: commission } },

    { path: '/admin', component: () => import('../views/admin/AdminDashboardView.vue'), meta: { roles: admin } },
    { path: '/admin/dossiers', component: () => import('../views/admin/AllDossiersView.vue'), meta: { roles: admin } },
    { path: '/admin/phases', component: () => import('../views/admin/PhaseManagementView.vue'), meta: { roles: admin } },
    { path: '/admin/users', component: () => import('../views/admin/UsersView.vue'), meta: { roles: admin } },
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

export default router
