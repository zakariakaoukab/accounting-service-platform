import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatMontant(montant: number): string {
  return new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency: 'MAD',
    minimumFractionDigits: 2,
  }).format(montant)
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(date))
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(2)}%`
}

// Constantes fiscales Maroc 2024
export const TAUX_TVA = {
  NORMAL: 20,
  INTERMEDIAIRE_1: 14,
  INTERMEDIAIRE_2: 10,
  REDUIT: 7,
} as const

export const TAUX_IS = {
  TIER_1: { seuil: 300000, taux: 10 },
  TIER_2: { seuil: 1000000, taux: 20 },
  TIER_3: { taux: 31 },
} as const

export const TAUX_CNSS_2024 = {
  SALARIAL: {
    CNSS: 4.48,
    AMO: 2.26,
    FIM: 0.40,
  },
  PATRONAL: {
    CNSS: 18.5,
    AMO: 2.26,
    AT: 1.13,
    CPF: 0.30,
  },
  PLAFOND_MENSUEL: 6000,
} as const

export const BARIR_IR_2024 = [
  { tranche: 40000, taux: 0 },
  { tranche: 55000, taux: 10 },
  { tranche: 70000, taux: 20 },
  { tranche: 85000, taux: 30 },
  { tranche: 180000, taux: 34 },
  { tranche: Infinity, taux: 38 },
] as const

export const JOURNAUX_TYPES = [
  { value: 'ACHAT', label: 'Journal des achats' },
  { value: 'VENTE', label: 'Journal des ventes' },
  { value: 'BANQUE', label: 'Journal de banque' },
  { value: 'CAISSE', label: 'Journal de caisse' },
  { value: 'OD', label: 'Opérations diverses' },
] as const

export const FORMES_JURIDIQUES = [
  'SA',
  'SARL',
  'SARL AU',
  'SNC',
  'SCS',
  'SPA',
  'Auto-entrepreneur',
  'Personne physique',
] as const
