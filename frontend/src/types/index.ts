// Types pour le plan comptable marocain (CGNC)
export interface PlanComptable {
  numero: string
  intitule: string
  classe: number
  parent?: string
  nature: 'actif' | 'passif' | 'charge' | 'produit' | 'gestion'
}

// Types pour les clients
export interface Client {
  id: string
  raisonSociale: string
  formeJuridique: FormeJuridique
  secteurActivite: string
  codeNAF: string
  ice: string
  if: string
  rc: string
  cnss: string
  patente: string
  adresse: string
  ville: string
  telephone: string
  email: string
  comptableId: string
  statut: 'en_cours' | 'cloture' | 'en_retard'
  exerciceEnCours: string
  dateCreation: string
  dateModification: string
}

export type FormeJuridique = 
  | 'SA'
  | 'SARL'
  | 'SARL_AU'
  | 'SNC'
  | 'SCS'
  | 'SPA'
  | 'Auto-entrepreneur'
  | 'Personne physique'

// Types pour les écritures comptables
export interface EcritureComptable {
  id: string
  clientId: string
  date: string
  numeroPiece: string
  journal: JournalType
  compte: string
  libelle: string
  debit: number
  credit: number
  devise: string
  exercice: string
  pieceJointe?: string
  dateCreation: string
  dateModification: string
}

export type JournalType = 
  | 'ACHAT'    // Journal des achats
  | 'VENTE'    // Journal des ventes
  | 'BANQUE'   // Journal de banque
  | 'CAISSE'   // Journal de caisse
  | 'OD'       // Opérations diverses

// Types pour les factures
export interface Facture {
  id: string
  clientId: string
  numero: string
  date: string
  type: 'achat' | 'vente'
  fournisseur?: string
  client?: string
  montantHT: number
  tva: number
  tauxTVA: number
  montantTTC: number
  statut: 'brouillon' | 'validee' | 'payee' | 'annulee'
  dateEcheance?: string
  pieceJointe?: string
}

// Types pour les calculs fiscaux
export interface DeclarationTVA {
  id: string
  clientId: string
  periode: string
  typeDeclaration: 'mensuelle' | 'trimestrielle'
  tvaCollectee: number
  tvaRécupérable: number
  tvaDeduire: number
  tvaAPayer: number
  dateDepot?: string
  statut: 'en_cours' | 'deposee' | 'en_retard'
}

export interface CalculIS {
  clientId: string
  exercice: string
  resultatFiscal: number
  baseImposable: number
  taux: number
  montantIS: number
  acomptes: number[]
  resteAPayer: number
}

export interface CalculIR {
  clientId: string
  exercice: string
  revenusBruts: number
  abattements: number
  revenusNets: number
  deductions: number
  revenuImposable: number
  impot: number
}

export interface CalculCNSS {
  clientId: string
  periode: string
  salaireBrut: number
  plafondCNSS: number
  partSalariale: {
    cnss: number
    amo: number
    fim: number
  }
  partPatronale: {
    cnss: number
    amo: number
    at: number
    cpf: number
  }
  total: number
}

// Types pour les états financiers
export interface BilanComptable {
  clientId: string
  exercice: string
  actif: {
    immobilisations: number
    actifCirculant: number
    disponibilites: number
    totalActif: number
  }
  passif: {
    capitauxPropres: number
    dettesFinancement: number
    dettesCirculantes: number
    totalPassif: number
  }
}

export interface CPC {
  clientId: string
  exercice: string
  produitsExploitation: number
  chargesExploitation: number
  resultatExploitation: number
  produitsFinanciers: number
  chargesFinancieres: number
  resultatFinancier: number
  resultatNet: number
}

export interface ESG {
  clientId: string
  exercice: string
  produitsVentes: number
  achatsConsommes: number
  valeurAjoutee: number
  ebe: number
  rex: number
  resultatNet: number
}

// Types pour les déclarations
export interface Declaration {
  id: string
  clientId: string
  type: 'TVA' | 'IS' | 'IR' | 'CNSS' | 'DAS' | 'TaxeProfessionnelle'
  periode: string
  dateEcheance: string
  dateDepot?: string
  montant: number
  statut: 'a_venir' | 'en_cours' | 'deposee' | 'en_retard'
  reference?: string
}

// Types pour les utilisateurs
export interface Utilisateur {
  id: string
  nom: string
  prenom: string
  email: string
  role: 'admin' | 'comptable' | 'assistant' | 'client'
  cabinetId?: string
  dateCreation: string
}

export interface Cabinet {
  id: string
  nom: string
  adresse: string
  ville: string
  telephone: string
  email: string
  ice: string
  numeroOrdre: string
}

// Types génériques
export interface PaginationResult<T> {
  data: T[]
  total: number
  page: number
  limit: number
}

export interface FilterOptions {
  search?: string
  statut?: string
  dateDebut?: string
  dateFin?: string
  exercice?: string
}

export interface KPICard {
  titre: string
  valeur: string | number
  variation: number
  unite?: string
  icone: string
}
