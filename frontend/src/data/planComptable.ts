import { PlanComptable } from '@/types'

// Plan Comptable Général Marocain (CGNC) - Classes 1 à 7
export const PLAN_COMPTABLE_CGNC: PlanComptable[] = [
  // CLASSE 1 - FINANCEMENT PERMANENT
  { numero: '11', intitule: 'Capital social ou individuel', classe: 1, nature: 'passif' },
  { numero: '111', intitule: 'Capital social', classe: 1, parent: '11', nature: 'passif' },
  { numero: '112', intitule: 'Capital individuel', classe: 1, parent: '11', nature: 'passif' },
  { numero: '119', intitule: 'Actionnaires, capital souscrit non appelé', classe: 1, parent: '11', nature: 'passif' },
  
  { numero: '12', intitule: 'Ecarts de réévaluation', classe: 1, nature: 'passif' },
  
  { numero: '13', intitule: 'Réserves', classe: 1, nature: 'passif' },
  { numero: '131', intitule: 'Réserve légale', classe: 1, parent: '13', nature: 'passif' },
  { numero: '132', intitule: 'Réserves statutaires', classe: 1, parent: '13', nature: 'passif' },
  { numero: '133', intitule: 'Réserves facultatives', classe: 1, parent: '13', nature: 'passif' },
  
  { numero: '14', intitule: 'Résultat net en instance de répartition', classe: 1, nature: 'passif' },
  { numero: '15', intitule: 'Report à nouveau', classe: 1, nature: 'passif' },
  { numero: '16', intitule: 'Résultat net de l\'exercice', classe: 1, nature: 'passif' },
  
  { numero: '17', intitule: 'Subventions d\'investissement', classe: 1, nature: 'passif' },
  { numero: '18', intitule: 'Provisions financières pour risques et charges', classe: 1, nature: 'passif' },
  
  { numero: '19', intitule: 'Dettes de financement', classe: 1, nature: 'passif' },
  { numero: '191', intitule: 'Emprunts auprès des établissements de crédit', classe: 1, parent: '19', nature: 'passif' },
  { numero: '192', intitule: 'Emprunts et dettes financières divers', classe: 1, parent: '19', nature: 'passif' },
  
  // CLASSE 2 - ACTIF IMMOBILISÉ
  { numero: '21', intitule: 'Immobilisations en non-valeurs', classe: 2, nature: 'actif' },
  { numero: '211', intitule: 'Frais préliminaires', classe: 2, parent: '21', nature: 'actif' },
  { numero: '212', intitule: 'Charges à répartir sur plusieurs exercices', classe: 2, parent: '21', nature: 'actif' },
  { numero: '213', intitule: 'Primes de remboursement des emprunts', classe: 2, parent: '21', nature: 'actif' },
  
  { numero: '22', intitule: 'Immobilisations incorporelles', classe: 2, nature: 'actif' },
  { numero: '221', intitule: 'Frais de recherche et développement', classe: 2, parent: '22', nature: 'actif' },
  { numero: '222', intitule: 'Fonds commercial', classe: 2, parent: '22', nature: 'actif' },
  { numero: '223', intitule: 'Autres immobilisations incorporelles', classe: 2, parent: '22', nature: 'actif' },
  
  { numero: '23', intitule: 'Immobilisations corporelles', classe: 2, nature: 'actif' },
  { numero: '231', intitule: 'Terrains', classe: 2, parent: '23', nature: 'actif' },
  { numero: '232', intitule: 'Constructions', classe: 2, parent: '23', nature: 'actif' },
  { numero: '233', intitule: 'Installations techniques, matériel et outillage', classe: 2, parent: '23', nature: 'actif' },
  { numero: '234', intitule: 'Matériel de transport', classe: 2, parent: '23', nature: 'actif' },
  { numero: '235', intitule: 'Mobilier, matériel de bureau et aménagements divers', classe: 2, parent: '23', nature: 'actif' },
  { numero: '238', intitule: 'Autres immobilisations corporelles', classe: 2, parent: '23', nature: 'actif' },
  
  { numero: '24', intitule: 'Immobilisations financières', classe: 2, nature: 'actif' },
  { numero: '241', intitule: 'Prêts immobilisés', classe: 2, parent: '24', nature: 'actif' },
  { numero: '242', intitule: 'Autres créances financières', classe: 2, parent: '24', nature: 'actif' },
  { numero: '243', intitule: 'Titres de participation', classe: 2, parent: '24', nature: 'actif' },
  
  // CLASSE 3 - ACTIF CIRCULANT
  { numero: '31', intitule: 'Stocks', classe: 3, nature: 'actif' },
  { numero: '311', intitule: 'Marchandises', classe: 3, parent: '31', nature: 'actif' },
  { numero: '312', intitule: 'Produits', classe: 3, parent: '31', nature: 'actif' },
  { numero: '313', intitule: 'Fournitures', classe: 3, parent: '31', nature: 'actif' },
  
  { numero: '32', intitule: 'Créances de l\'actif circulant', classe: 3, nature: 'actif' },
  { numero: '321', intitule: 'Fournisseurs débiteurs', classe: 3, parent: '32', nature: 'actif' },
  { numero: '322', intitule: 'Clients et comptes rattachés', classe: 3, parent: '32', nature: 'actif' },
  { numero: '323', intitule: 'Personnel', classe: 3, parent: '32', nature: 'actif' },
  { numero: '324', intitule: 'État', classe: 3, parent: '32', nature: 'actif' },
  
  { numero: '34', intitule: 'Titres et valeurs de placement', classe: 3, nature: 'actif' },
  
  // CLASSE 4 - PASSIF CIRCULANT
  { numero: '41', intitule: 'Fournisseurs et comptes rattachés', classe: 4, nature: 'passif' },
  { numero: '411', intitule: 'Fournisseurs d\'exploitation', classe: 4, parent: '41', nature: 'passif' },
  { numero: '412', intitule: 'Fournisseurs d\'immobilisations', classe: 4, parent: '41', nature: 'passif' },
  
  { numero: '42', intitule: 'Clients créditeurs, avances et acomptes', classe: 4, nature: 'passif' },
  
  { numero: '43', intitule: 'Personnel', classe: 4, nature: 'passif' },
  { numero: '431', intitule: 'Rémunérations dues au personnel', classe: 4, parent: '43', nature: 'passif' },
  { numero: '432', intitule: 'Charges sociales à payer', classe: 4, parent: '43', nature: 'passif' },
  
  { numero: '44', intitule: 'État', classe: 4, nature: 'passif' },
  { numero: '441', intitule: 'État, TVA facturée', classe: 4, parent: '44', nature: 'passif' },
  { numero: '442', intitule: 'État, TVA due', classe: 4, parent: '44', nature: 'passif' },
  { numero: '443', intitule: 'État, impôts et taxes à payer', classe: 4, parent: '44', nature: 'passif' },
  { numero: '444', intitule: 'État, impôts sur les résultats', classe: 4, parent: '44', nature: 'passif' },
  { numero: '445', intitule: 'État, subventions', classe: 4, parent: '44', nature: 'passif' },
  { numero: '446', intitule: 'État, TVA récupérable', classe: 4, parent: '44', nature: 'passif' },
  { numero: '447', intitule: 'État, avoirs en cours d\'obtention', classe: 4, parent: '44', nature: 'passif' },
  
  { numero: '45', intitule: 'Organismes sociaux', classe: 4, nature: 'passif' },
  { numero: '451', intitule: 'CNSS', classe: 4, parent: '45', nature: 'passif' },
  { numero: '452', intitule: 'Caisses de retraite', classe: 4, parent: '45', nature: 'passif' },
  { numero: '453', intitule: 'Mutuelles', classe: 4, parent: '45', nature: 'passif' },
  
  { numero: '46', intitule: 'Autres créanciers et débiteurs divers', classe: 4, nature: 'passif' },
  
  { numero: '48', intitule: 'Provisions pour risques et charges', classe: 4, nature: 'passif' },
  
  // CLASSE 5 - TRÉSORERIE
  { numero: '51', intitule: 'Trésorerie - Actif', classe: 5, nature: 'actif' },
  { numero: '511', intitule: 'Banques', classe: 5, parent: '51', nature: 'actif' },
  { numero: '512', intitule: 'CCP', classe: 5, parent: '51', nature: 'actif' },
  { numero: '514', intitule: 'Autres établissements financiers', classe: 5, parent: '51', nature: 'actif' },
  { numero: '516', intitule: 'Valeurs à l\'encaissement', classe: 5, parent: '51', nature: 'actif' },
  
  { numero: '52', intitule: 'Caisse', classe: 5, nature: 'actif' },
  { numero: '521', intitule: 'Caisse principale', classe: 5, parent: '52', nature: 'actif' },
  
  { numero: '53', intitule: 'Trésorerie - Passif', classe: 5, nature: 'passif' },
  { numero: '531', intitule: 'Crédits d\'escompte', classe: 5, parent: '53', nature: 'passif' },
  { numero: '532', intitule: 'Crédits de trésorerie', classe: 5, parent: '53', nature: 'passif' },
  
  // CLASSE 6 - CHARGES
  { numero: '61', intitule: 'Achats', classe: 6, nature: 'charge' },
  { numero: '611', intitule: 'Achats de marchandises', classe: 6, parent: '61', nature: 'charge' },
  { numero: '612', intitule: 'Achats de matières et fournitures', classe: 6, parent: '61', nature: 'charge' },
  { numero: '613', intitule: 'Achats de produits', classe: 6, parent: '61', nature: 'charge' },
  { numero: '614', intitule: 'Achats de matières et fournitures consommables', classe: 6, parent: '61', nature: 'charge' },
  
  { numero: '615', intitule: 'Variation de stocks', classe: 6, parent: '61', nature: 'charge' },
  
  { numero: '62', intitule: 'Autres charges externes', classe: 6, nature: 'charge' },
  { numero: '621', intitule: 'Locations', classe: 6, parent: '62', nature: 'charge' },
  { numero: '622', intitule: 'Entretien et réparations', classe: 6, parent: '62', nature: 'charge' },
  { numero: '623', intitule: 'Primes d\'assurances', classe: 6, parent: '62', nature: 'charge' },
  { numero: '624', intitule: 'Rémunérations d\'intermédiaires et honoraires', classe: 6, parent: '62', nature: 'charge' },
  { numero: '625', intitule: 'Frais de poste et télécommunications', classe: 6, parent: '62', nature: 'charge' },
  { numero: '626', intitule: 'Frais de transport et déplacements', classe: 6, parent: '62', nature: 'charge' },
  { numero: '627', intitule: 'Frais de voyage et missions', classe: 6, parent: '62', nature: 'charge' },
  
  { numero: '63', intitule: 'Charges de personnel', classe: 6, nature: 'charge' },
  { numero: '631', intitule: 'Rémunérations du personnel', classe: 6, parent: '63', nature: 'charge' },
  { numero: '632', intitule: 'Charges sociales', classe: 6, parent: '63', nature: 'charge' },
  
  { numero: '64', intitule: 'Charges fiscales et assimilées', classe: 6, nature: 'charge' },
  { numero: '641', intitule: 'Taxes sur les véhicules', classe: 6, parent: '64', nature: 'charge' },
  { numero: '642', intitule: 'Taxe professionnelle', classe: 6, parent: '64', nature: 'charge' },
  { numero: '643', intitule: 'Taxe de services communaux', classe: 6, parent: '64', nature: 'charge' },
  { numero: '644', intitule: 'Autres impôts et taxes', classe: 6, parent: '64', nature: 'charge' },
  
  { numero: '65', intitule: 'Autres charges de gestion courante', classe: 6, nature: 'charge' },
  { numero: '651', intitule: 'Redevances et redevances', classe: 6, parent: '65', nature: 'charge' },
  { numero: '652', intitule: 'Dons et subventions accordés', classe: 6, parent: '65', nature: 'charge' },
  { numero: '653', intitule: 'Pertes sur créances irrécupérables', classe: 6, parent: '65', nature: 'charge' },
  { numero: '654', intitule: 'Pénalités et amendes', classe: 6, parent: '65', nature: 'charge' },
  
  { numero: '66', intitule: 'Charges financières', classe: 6, nature: 'charge' },
  { numero: '661', intitule: 'Charges d\'intérêts', classe: 6, parent: '66', nature: 'charge' },
  { numero: '662', intitule: 'Pertes de change', classe: 6, parent: '66', nature: 'charge' },
  
  { numero: '67', intitule: 'Charges non courantes', classe: 6, nature: 'charge' },
  { numero: '68', intitule: 'Dotations d\'exploitation', classe: 6, nature: 'charge' },
  { numero: '681', intitule: 'DAP aux amortissements', classe: 6, parent: '68', nature: 'charge' },
  { numero: '682', intitule: 'DAP aux provisions', classe: 6, parent: '68', nature: 'charge' },
  
  // CLASSE 7 - PRODUITS
  { numero: '71', intitule: 'Ventes de marchandises', classe: 7, nature: 'produit' },
  { numero: '711', intitule: 'Ventes de marchandises', classe: 7, parent: '71', nature: 'produit' },
  
  { numero: '72', intitule: 'Ventes de produits', classe: 7, nature: 'produit' },
  { numero: '721', intitule: 'Ventes de produits finis', classe: 7, parent: '72', nature: 'produit' },
  { numero: '722', intitule: 'Ventes de produits intermédiaires', classe: 7, parent: '72', nature: 'produit' },
  
  { numero: '73', intitule: 'Ventes de services', classe: 7, nature: 'produit' },
  { numero: '731', intitule: 'Prestations de services', classe: 7, parent: '73', nature: 'produit' },
  
  { numero: '74', intitule: 'Autres produits ordinaires', classe: 7, nature: 'produit' },
  { numero: '741', intitule: 'Redevances et revenus divers', classe: 7, parent: '74', nature: 'produit' },
  { numero: '742', intitule: 'Subventions d\'exploitation', classe: 7, parent: '74', nature: 'produit' },
  
  { numero: '75', intitule: 'Produits financiers', classe: 7, nature: 'produit' },
  { numero: '751', intitule: 'Revenus de créances', classe: 7, parent: '75', nature: 'produit' },
  { numero: '752', intitule: 'Gains de change', classe: 7, parent: '75', nature: 'produit' },
  
  { numero: '76', intitule: 'Produits non courants', classe: 7, nature: 'produit' },
  
  { numero: '77', intitule: 'Reprises d\'exploitation', classe: 7, nature: 'produit' },
  { numero: '78', intitule: 'Transferts de charges', classe: 7, nature: 'produit' },
]

// Fonction utilitaire pour rechercher un compte
export function searchCompte(query: string): PlanComptable[] {
  const normalizedQuery = query.toLowerCase()
  return PLAN_COMPTABLE_CGNC.filter(
    (compte) =>
      compte.numero.includes(normalizedQuery) ||
      compte.intitule.toLowerCase().includes(normalizedQuery)
  )
}

// Fonction pour obtenir les comptes par classe
export function getComptesByClasse(classe: number): PlanComptable[] {
  return PLAN_COMPTABLE_CGNC.filter((c) => c.classe === classe)
}

// Fonction pour obtenir les comptes par nature
export function getComptesByNature(nature: PlanComptable['nature']): PlanComptable[] {
  return PLAN_COMPTABLE_CGNC.filter((c) => c.nature === nature)
}
