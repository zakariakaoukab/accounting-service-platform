// Constants fiscaux Maroc 2024
const TAUX_TVA = {
  NORMAL: 20,
  INTERMEDIAIRE_1: 14,
  INTERMEDIAIRE_2: 10,
  REDUIT: 7,
}

const TAUX_IS = {
  TIER_1_SEUIL: 300000,
  TIER_1_TAUX: 0.10,
  TIER_2_SEUIL: 1000000,
  TIER_2_TAUX: 0.20,
  TIER_3_TAUX: 0.31,
}

const BARIR_IR = [
  { limite: 40000, taux: 0 },
  { limite: 55000, taux: 0.10 },
  { limite: 70000, taux: 0.20 },
  { limite: 85000, taux: 0.30 },
  { limite: 180000, taux: 0.34 },
  { limite: Infinity, taux: 0.38 },
]

const TAUX_CNSS = {
  SALARIAL: {
    CNSS: 0.0448,
    AMO: 0.0226,
    FIM: 0.004,
  },
  PATRONAL: {
    CNSS: 0.185,
    AMO: 0.0226,
    AT: 0.0113,
    CPF: 0.003,
  },
  PLAFOND: 6000,
}

export class FiscalService {
  calculateTVA(data: { tvaCollectee: number; tvaRecuperable: number }) {
    const { tvaCollectee, tvaRecuperable } = data
    const tvaNet = tvaCollectee - tvaRecuperable
    
    return {
      tvaCollectee,
      tvaRecuperable,
      tvaNet,
      situation: tvaNet > 0 ? 'debiteur' : 'crediteur',
      montantAPayer: Math.max(0, tvaNet),
      creditTVA: Math.abs(Math.min(0, tvaNet)),
    }
  }

  calculateIS(data: { resultatFiscal: number; reintegrations?: number; deductions?: number }) {
    const { resultatFiscal, reintegrations = 0, deductions = 0 } = data
    const baseImposable = resultatFiscal + reintegrations - deductions
    
    if (baseImposable <= 0) {
      return { baseImposable, impot: 0, details: [] }
    }

    let impot = 0
    const details: { tranche: string; taux: number; montant: number }[] = []
    let remaining = baseImposable

    // Tier 1: 0 - 300,000 at 10%
    const tier1Amount = Math.min(remaining, TAUX_IS.TIER_1_SEUIL)
    if (tier1Amount > 0) {
      const tier1Tax = tier1Amount * TAUX_IS.TIER_1_TAUX
      details.push({
        tranche: `0 - ${TAUX_IS.TIER_1_SEUIL.toLocaleString('fr-FR')}`,
        taux: TAUX_IS.TIER_1_TAUX * 100,
        montant: tier1Tax,
      })
      impot += tier1Tax
      remaining -= tier1Amount
    }

    // Tier 2: 300,000 - 1,000,000 at 20%
    const tier2Range = TAUX_IS.TIER_2_SEUIL - TAUX_IS.TIER_1_SEUIL
    const tier2Amount = Math.min(remaining, tier2Range)
    if (tier2Amount > 0) {
      const tier2Tax = tier2Amount * TAUX_IS.TIER_2_TAUX
      details.push({
        tranche: `${TAUX_IS.TIER_1_SEUIL.toLocaleString('fr-FR')} - ${TAUX_IS.TIER_2_SEUIL.toLocaleString('fr-FR')}`,
        taux: TAUX_IS.TIER_2_TAUX * 100,
        montant: tier2Tax,
      })
      impot += tier2Tax
      remaining -= tier2Amount
    }

    // Tier 3: > 1,000,000 at 31%
    if (remaining > 0) {
      const tier3Tax = remaining * TAUX_IS.TIER_3_TAUX
      details.push({
        tranche: `> ${TAUX_IS.TIER_2_SEUIL.toLocaleString('fr-FR')}`,
        taux: TAUX_IS.TIER_3_TAUX * 100,
        montant: tier3Tax,
      })
      impot += tier3Tax
    }

    return {
      baseImposable,
      impot,
      details,
      tauxEffectif: baseImposable > 0 ? (impot / baseImposable) * 100 : 0,
    }
  }

  calculateIR(data: { revenusBruts: number }) {
    const { revenusBruts } = data
    
    // Abattement forfaitaire de 20% (min 1,500, max 30,000)
    const abattement = Math.max(1500, Math.min(30000, revenusBruts * 0.20))
    const revenuImposable = revenusBruts - abattement

    if (revenuImposable <= 0) {
      return { revenusBruts, abattement, revenuImposable, impot: 0, details: [] }
    }

    let impot = 0
    const details: { tranche: string; taux: number; montant: number }[] = []
    let remaining = revenuImposable
    let previousLimit = 0

    for (const bracket of BARIR_IR) {
      if (remaining <= 0) break

      const bracketSize = bracket.limite - previousLimit
      const taxableInBracket = Math.min(remaining, bracketSize)
      
      if (taxableInBracket > 0) {
        const taxInBracket = taxableInBracket * bracket.taux
        details.push({
          tranche: `${previousLimit.toLocaleString('fr-FR')} - ${bracket.limite === Infinity ? '∞' : bracket.limite.toLocaleString('fr-FR')}`,
          taux: bracket.taux * 100,
          montant: taxInBracket,
        })
        impot += taxInBracket
        remaining -= taxableInBracket
      }
      
      previousLimit = bracket.limite
    }

    return {
      revenusBruts,
      abattement,
      revenuImposable,
      impot,
      details,
      tauxEffectif: revenusBruts > 0 ? (impot / revenusBruts) * 100 : 0,
    }
  }

  calculateCNSS(data: { salaireBrut: number }) {
    const { salaireBrut } = data
    const baseCalcul = Math.min(salaireBrut, TAUX_CNSS.PLAFOND)

    const partSalariale = {
      cnss: baseCalcul * TAUX_CNSS.SALARIAL.CNSS,
      amo: baseCalcul * TAUX_CNSS.SALARIAL.AMO,
      fim: salaireBrut * TAUX_CNSS.SALARIAL.FIM,
    }

    const partPatronale = {
      cnss: baseCalcul * TAUX_CNSS.PATRONAL.CNSS,
      amo: baseCalcul * TAUX_CNSS.PATRONAL.AMO,
      at: baseCalcul * TAUX_CNSS.PATRONAL.AT,
      cpf: baseCalcul * TAUX_CNSS.PATRONAL.CPF,
    }

    const totalSalarial = partSalariale.cnss + partSalariale.amo + partSalariale.fim
    const totalPatronal = partPatronale.cnss + partPatronale.amo + partPatronale.at + partPatronale.cpf

    return {
      salaireBrut,
      baseCalcul,
      plafond: TAUX_CNSS.PLAFOND,
      partSalariale,
      partPatronale,
      totalSalarial,
      totalPatronal,
      total: totalSalarial + totalPatronal,
    }
  }
}
