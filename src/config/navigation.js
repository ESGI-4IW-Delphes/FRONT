export const employeeLinks = [
  { to: '/dashboard', label: 'Tableau de bord' },
  { to: '/new-request', label: '+ Nouvelle demande' },
  { to: '/my-requests', label: 'Mes demandes' },
]

export const commissionLinks = [
  { to: '/commission', label: 'À examiner' },
  { to: '/commission/dossiers', label: 'Tous les dossiers' },
]

export const adminLinks = [
  { to: '/admin', label: 'Tableau de bord' },
  { to: '/admin/dossiers', label: 'Tous les dossiers' },
  { to: '/admin/phases', label: 'Gestion des phases' },
  { to: '/admin/users', label: 'Utilisateurs' },
]

export const linksByRole = {
  employee: employeeLinks,
  manager: employeeLinks,
  commission: commissionLinks,
  admin: adminLinks,
}

export const homeByRole = {
  employee: '/dashboard',
  manager: '/dashboard',
  commission: '/commission',
  admin: '/admin',
}
