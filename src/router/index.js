import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      component: () => import('../views/auth/LoginView.vue')
    },
    {
      path: '/dashboard',
      component: () => import('../views/employee/DashboardView.vue')
    },
    {
      path: '/new-request',
      component: () => import('../views/employee/NewRequestView.vue')
    },
    {
      path: '/my-requests',
      component: () => import('../views/employee/MyRequestsView.vue')
    },
    {
      path: '/confirmation',
      component: () => import('../views/employee/ConfirmationView.vue')
    },
    {
      path: '/admin',
      component: () => import('../views/admin/AdminDashboardView.vue')
    },
    {
      path: '/admin/dossiers',
      component: () => import('../views/admin/AllDossiersView.vue')
    },
    {
      path: '/admin/phases',
      component: () => import('../views/admin/PhaseManagementView.vue')
    },
    {
      path: '/commission',
      component: () => import('../views/commission/CommissionView.vue')
    },
    {
      path: '/commission/dossiers',
      component: () => import('../views/commission/AllDossiersCommissionView.vue')
    },
    {
      path: '/commission/dossiers/:id',
      component: () => import('../views/commission/DossierDetailView.vue')
    },
    {
      path: '/commission/approved',
      component: () => import('../views/commission/ApprovedView.vue')
    }
  ]
})

export default router