import { statusLabels } from '../config/labels'
import { authorName } from './format'

// Une cellule contenant ; " ou un retour à la ligne doit être entourée de guillemets
const cell = (value) => {
  let text = String(value ?? '')
  // Protection contre l'injection de formules : Excel exécute une cellule qui commence par = + - ou @
  if (typeof value === 'string' && /^[=+\-@]/.test(text)) text = `'${text}`
  return /[;"\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

export function dossiersToCsv(dossiers) {
  const header = ['ID', 'Titre', 'Auteur', 'E-mail', 'Campagne', 'Budget demandé (€)', 'Statut', 'Date de dépôt']
  const lines = dossiers.map((d) => [
    d.id,
    d.title,
    authorName(d),
    d.author_email,
    d.campaign_name,
    Number(d.budget_requested),
    statusLabels[d.status] ?? d.status,
    d.created_at ? new Date(d.created_at).toLocaleDateString('fr-FR') : '',
  ])
  // Séparateur « ; » : c'est celui qu'Excel attend avec un réglage français
  return [header, ...lines].map((line) => line.map(cell).join(';')).join('\r\n')
}

export function downloadCsv(filename, csv) {
  // Le BOM (\uFEFF) indique à Excel que le fichier est en UTF-8, sinon les accents sont abîmés
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}