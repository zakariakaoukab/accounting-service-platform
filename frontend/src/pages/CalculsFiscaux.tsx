import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calculator, ArrowRight, Info, FileText, Download } from 'lucide-react'
import { TabNavigation } from '@/components/ui/TabNavigation'
import { formatMontant, TAUX_TVA, TAUX_IS, TAUX_CNSS_2024, BARIR_IR_2024 } from '@/lib/utils'

export function CalculsFiscaux() {
  const [activeTab, setActiveTab] = useState('tva')

  const tabs = [
    { id: 'tva', label: 'TVA', icon: <Calculator className="w-4 h-4" /> },
    { id: 'is', label: 'IS', icon: <Calculator className="w-4 h-4" /> },
    { id: 'ir', label: 'IR', icon: <Calculator className="w-4 h-4" /> },
    { id: 'cnss', label: 'CNSS', icon: <Calculator className="w-4 h-4" /> },
  ]

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <header className="bg-surface/50 border-b border-border/50 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl font-bold text-white">Calculs fiscaux</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Simulateur TVA, IS, IR et CNSS conforme à la fiscalité marocaine
            </p>
          </div>
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Exporter
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="px-6 py-4 border-b border-border/50">
        <TabNavigation tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'tva' && <TVACalculator />}
        {activeTab === 'is' && <ISCalculator />}
        {activeTab === 'ir' && <IRCalculator />}
        {activeTab === 'cnss' && <CNSSCalculator />}
      </div>
    </div>
  )
}

// TVA Calculator
function TVACalculator() {
  const [tvaCollectee, setTvaCollectee] = useState('')
  const [tvaRecuperable, setTvaRecuperable] = useState('')
  const [result, setResult] = useState<{
    tvaNet: number
    situation: 'crediteur' | 'debiteur'
  } | null>(null)

  const handleCalculate = () => {
    const collectee = parseFloat(tvaCollectee) || 0
    const recuperable = parseFloat(tvaRecuperable) || 0
    const net = collectee - recuperable

    setResult({
      tvaNet: net,
      situation: net > 0 ? 'debiteur' : 'crediteur',
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Info card */}
      <div className="glass-card rounded-lg p-4 border border-info/20">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-info mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-white">TVA au Maroc</p>
            <p className="text-sm text-muted-foreground mt-1">
              Taux applicables: {TAUX_TVA.NORMAL}% (normal), {TAUX_TVA.INTERMEDIAIRE_1}% (intermédiaire 1), 
              {TAUX_TVA.INTERMEDIAIRE_2}% (intermédiaire 2), {TAUX_TVA.REDUIT}% (réduit)
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input form */}
        <div className="glass-card rounded-lg p-6">
          <h2 className="font-semibold text-white mb-4">Données de la période</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                TVA Collectée (MAD)
              </label>
              <input
                type="number"
                value={tvaCollectee}
                onChange={(e) => setTvaCollectee(e.target.value)}
                placeholder="0.00"
                className="input-base w-full font-mono"
              />
              <p className="text-xs text-muted-foreground mt-1">
                TVA facturée sur les ventes
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                TVA Récupérable (MAD)
              </label>
              <input
                type="number"
                value={tvaRecuperable}
                onChange={(e) => setTvaRecuperable(e.target.value)}
                placeholder="0.00"
                className="input-base w-full font-mono"
              />
              <p className="text-xs text-muted-foreground mt-1">
                TVA sur les achats et charges
              </p>
            </div>

            <button onClick={handleCalculate} className="btn-primary w-full flex items-center justify-center gap-2">
              <Calculator className="w-4 h-4" />
              Calculer la TVA
            </button>
          </div>
        </div>

        {/* Results */}
        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-lg p-6"
          >
            <h2 className="font-semibold text-white mb-4">Résultat</h2>
            <div className="space-y-4">
              <div className="p-4 bg-surfaceLight/50 rounded-lg">
                <p className="text-sm text-muted-foreground">TVA nette à payer</p>
                <p className={`text-3xl font-bold font-mono mt-1 ${
                  result.tvaNet > 0 ? 'text-error' : 'text-success'
                }`}>
                  {formatMontant(Math.abs(result.tvaNet))}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {result.situation === 'debiteur' 
                    ? 'TVA à payer à l\'État' 
                    : 'Crédit de TVA à reporter'}
                </p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-border/50">
                  <span className="text-muted-foreground">TVA collectée</span>
                  <span className="font-mono text-white">{formatMontant(parseFloat(tvaCollectee) || 0)}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border/50">
                  <span className="text-muted-foreground">TVA récupérable</span>
                  <span className="font-mono text-white">{formatMontant(parseFloat(tvaRecuperable) || 0)}</span>
                </div>
                <div className="flex items-center justify-between py-2 font-semibold">
                  <span className="text-white">TVA nette</span>
                  <span className={`font-mono ${result.tvaNet > 0 ? 'text-error' : 'text-success'}`}>
                    {formatMontant(Math.abs(result.tvaNet))}
                  </span>
                </div>
              </div>

              <button className="btn-secondary w-full flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" />
                Générer la déclaration TVA
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

// IS Calculator
function ISCalculator() {
  const [resultatFiscal, setResultatFiscal] = useState('')
  const [reintegrations, setReintegrations] = useState('')
  const [deductions, setDeductions] = useState('')
  const [result, setResult] = useState<{
    baseImposable: number
    impot: number
    details: { min: number; max: number; taux: number; impot: number }[]
  } | null>(null)

  const handleCalculate = () => {
    const resultat = parseFloat(resultatFiscal) || 0
    const reint = parseFloat(reintegrations) || 0
    const deduc = parseFloat(deductions) || 0
    
    const baseImposable = resultat + reint - deduc
    
    // IS calculation with progressive rates (Morocco 2024)
    let impot = 0
    const details: { min: number; max: number; taux: number; impot: number }[] = []
    
    let remaining = baseImposable
    
    // Tier 1: 0 - 300,000 at 10%
    const tier1 = Math.min(remaining, 300000)
    if (tier1 > 0) {
      details.push({ min: 0, max: 300000, taux: 10, impot: tier1 * 0.10 })
      impot += tier1 * 0.10
      remaining -= tier1
    }
    
    // Tier 2: 300,000 - 1,000,000 at 20%
    const tier2 = Math.min(remaining, 700000)
    if (tier2 > 0) {
      details.push({ min: 300000, max: 1000000, taux: 20, impot: tier2 * 0.20 })
      impot += tier2 * 0.20
      remaining -= tier2
    }
    
    // Tier 3: > 1,000,000 at 31%
    if (remaining > 0) {
      details.push({ min: 1000000, max: Infinity, taux: 31, impot: remaining * 0.31 })
      impot += remaining * 0.31
    }
    
    setResult({ baseImposable, impot, details })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="glass-card rounded-lg p-4 border border-info/20">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-info mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-white">Impôt sur les Sociétés (IS)</p>
            <p className="text-sm text-muted-foreground mt-1">
              Barème progressif: 10% (0-300K), 20% (300K-1M), 31% (&gt;1M) - Loi de finances 2024
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-lg p-6">
          <h2 className="font-semibold text-white mb-4">Résultat fiscal</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Bénéfice comptable (MAD)
              </label>
              <input
                type="number"
                value={resultatFiscal}
                onChange={(e) => setResultatFiscal(e.target.value)}
                placeholder="0.00"
                className="input-base w-full font-mono"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Réintégrations (MAD)
              </label>
              <input
                type="number"
                value={reintegrations}
                onChange={(e) => setReintegrations(e.target.value)}
                placeholder="0.00"
                className="input-base w-full font-mono"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Charges non déductibles, amendes, etc.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Déductions (MAD)
              </label>
              <input
                type="number"
                value={deductions}
                onChange={(e) => setDeductions(e.target.value)}
                placeholder="0.00"
                className="input-base w-full font-mono"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Produits exonérés, déficits reportables, etc.
              </p>
            </div>

            <button onClick={handleCalculate} className="btn-primary w-full flex items-center justify-center gap-2">
              <Calculator className="w-4 h-4" />
              Calculer l'IS
            </button>
          </div>
        </div>

        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-lg p-6"
          >
            <h2 className="font-semibold text-white mb-4">Résultat du calcul IS</h2>
            <div className="space-y-4">
              <div className="p-4 bg-surfaceLight/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Impôt sur les sociétés</p>
                <p className="text-3xl font-bold font-mono text-primary mt-1">
                  {formatMontant(result.impot)}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Base imposable: {formatMontant(result.baseImposable)}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-white">Détail par tranche</p>
                {result.details.map((d, i) => (
                  <div key={i} className="flex items-center justify-between py-2 px-3 bg-surfaceLight/30 rounded">
                    <span className="text-sm text-muted-foreground">
                      {d.max === Infinity ? `> ${formatMontant(d.min)}` : 
                        `${formatMontant(d.min)} - ${formatMontant(d.max)}`} @ {d.taux}%
                    </span>
                    <span className="font-mono text-white">{formatMontant(d.impot)}</span>
                  </div>
                ))}
              </div>

              <button className="btn-secondary w-full flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" />
                Générer la déclaration IS
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

// IR Calculator
function IRCalculator() {
  const [revenusBruts, setRevenusBruts] = useState('')
  const [result, setResult] = useState<{
    revenuNet: number
    revenuImposable: number
    impot: number
    details: { tranche: number; taux: number; impot: number }[]
  } | null>(null)

  const handleCalculate = () => {
    const brut = parseFloat(revenusBruts) || 0
    
    // Abattement forfaitaire de 20% (min 1,500, max 30,000)
    const abattement = Math.max(1500, Math.min(30000, brut * 0.20))
    const revenuNet = brut - abattement
    
    // IR calculation with progressive brackets
    let remaining = revenuNet
    let impot = 0
    const details: { tranche: number; taux: number; impot: number }[] = []
    
    let previousThreshold = 0
    for (const bracket of BARIR_IR_2024) {
      if (remaining <= 0) break
      
      const taxableInBracket = Math.min(remaining, bracket.tranche - previousThreshold)
      if (taxableInBracket > 0) {
        const impotBracket = taxableInBracket * (bracket.taux / 100)
        details.push({ tranche: bracket.tranche, taux: bracket.taux, impot: impotBracket })
        impot += impotBracket
        remaining -= taxableInBracket
      }
      previousThreshold = bracket.tranche
    }
    
    setResult({ revenuNet, revenuImposable: revenuNet, impot, details })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="glass-card rounded-lg p-4 border border-info/20">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-info mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-white">Impôt sur le Revenu (IR)</p>
            <p className="text-sm text-muted-foreground mt-1">
              Barème progressif avec abattement de 20% (min: 1,500 MAD, max: 30,000 MAD)
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-lg p-6">
          <h2 className="font-semibold text-white mb-4">Revenus annuels</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Revenus bruts annuels (MAD)
              </label>
              <input
                type="number"
                value={revenusBruts}
                onChange={(e) => setRevenusBruts(e.target.value)}
                placeholder="0.00"
                className="input-base w-full font-mono"
              />
            </div>

            <button onClick={handleCalculate} className="btn-primary w-full flex items-center justify-center gap-2">
              <Calculator className="w-4 h-4" />
              Calculer l'IR
            </button>
          </div>
        </div>

        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-lg p-6"
          >
            <h2 className="font-semibold text-white mb-4">Résultat du calcul IR</h2>
            <div className="space-y-4">
              <div className="p-4 bg-surfaceLight/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Impôt sur le revenu</p>
                <p className="text-3xl font-bold font-mono text-primary mt-1">
                  {formatMontant(result.impot)}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Revenu imposable: {formatMontant(result.revenuImposable)}
                </p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-border/50">
                  <span className="text-muted-foreground">Revenus bruts</span>
                  <span className="font-mono text-white">{formatMontant(parseFloat(revenusBruts) || 0)}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border/50">
                  <span className="text-muted-foreground">Abattement 20%</span>
                  <span className="font-mono text-success">-{formatMontant(parseFloat(revenusBruts) || 0 - result.revenuNet)}</span>
                </div>
                <div className="flex items-center justify-between py-2 font-semibold">
                  <span className="text-white">Revenu imposable</span>
                  <span className="font-mono text-white">{formatMontant(result.revenuImposable)}</span>
                </div>
              </div>

              <button className="btn-secondary w-full flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" />
                Générer la déclaration IR
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

// CNSS Calculator
function CNSSCalculator() {
  const [salaireBrut, setSalaireBrut] = useState('')
  const [result, setResult] = useState<{
    partSalariale: number
    partPatronale: number
    total: number
    details: any
  } | null>(null)

  const handleCalculate = () => {
    const brut = parseFloat(salaireBrut) || 0
    const plafond = TAUX_CNSS_2024.PLAFOND_MENSUEL
    const baseCalcul = Math.min(brut, plafond)
    
    const partSalariale = {
      cnss: baseCalcul * (TAUX_CNSS_2024.SALARIAL.CNSS / 100),
      amo: baseCalcul * (TAUX_CNSS_2024.SALARIAL.AMO / 100),
      fim: brut * (TAUX_CNSS_2024.SALARIAL.FIM / 100),
    }
    
    const partPatronale = {
      cnss: baseCalcul * (TAUX_CNSS_2024.PATRONAL.CNSS / 100),
      amo: baseCalcul * (TAUX_CNSS_2024.PATRONAL.AMO / 100),
      at: baseCalcul * (TAUX_CNSS_2024.PATRONAL.AT / 100),
      cpf: baseCalcul * (TAUX_CNSS_2024.PATRONAL.CPF / 100),
    }
    
    const totalSalarial = partSalariale.cnss + partSalariale.amo + partSalariale.fim
    const totalPatronal = partPatronale.cnss + partPatronale.amo + partPatronale.at + partPatronale.cpf
    
    setResult({
      partSalariale: totalSalarial,
      partPatronale: totalPatronal,
      total: totalSalarial + totalPatronal,
      details: { partSalariale, partPatronale, baseCalcul },
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="glass-card rounded-lg p-4 border border-info/20">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-info mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-white">CNSS & AMO</p>
            <p className="text-sm text-muted-foreground mt-1">
              Plafond CNSS: {formatMontant(TAUX_CNSS_2024.PLAFOND_MENSUEL)}/mois | 
              Salarial: {(TAUX_CNSS_2024.SALARIAL.CNSS + TAUX_CNSS_2024.SALARIAL.AMO + TAUX_CNSS_2024.SALARIAL.FIM).toFixed(2)}% | 
              Patronal: {(TAUX_CNSS_2024.PATRONAL.CNSS + TAUX_CNSS_2024.PATRONAL.AMO + TAUX_CNSS_2024.PATRONAL.AT + TAUX_CNSS_2024.PATRONAL.CPF).toFixed(2)}%
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-lg p-6">
          <h2 className="font-semibold text-white mb-4">Salaire mensuel</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Salaire brut mensuel (MAD)
              </label>
              <input
                type="number"
                value={salaireBrut}
                onChange={(e) => setSalaireBrut(e.target.value)}
                placeholder="0.00"
                className="input-base w-full font-mono"
              />
            </div>

            <button onClick={handleCalculate} className="btn-primary w-full flex items-center justify-center gap-2">
              <Calculator className="w-4 h-4" />
              Calculer les cotisations
            </button>
          </div>
        </div>

        {result && result.details && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-lg p-6"
          >
            <h2 className="font-semibold text-white mb-4">Cotisations CNSS</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-surfaceLight/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">Part salariale</p>
                  <p className="text-xl font-bold font-mono text-error mt-1">
                    {formatMontant(result.partSalariale)}
                  </p>
                </div>
                <div className="p-4 bg-surfaceLight/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">Part patronale</p>
                  <p className="text-xl font-bold font-mono text-warning mt-1">
                    {formatMontant(result.partPatronale)}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <p className="text-sm text-muted-foreground">Total cotisations</p>
                <p className="text-2xl font-bold font-mono text-primary mt-1">
                  {formatMontant(result.total)}
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-medium text-white">Détail part salariale</p>
                <div className="space-y-2 text-sm">
                  <DetailRow label="CNSS (4.48%)" value={result.details.partSalariale.cnss} />
                  <DetailRow label="AMO (2.26%)" value={result.details.partSalariale.amo} />
                  <DetailRow label="FIM (0.40%)" value={result.details.partSalariale.fim} />
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-medium text-white">Détail part patronale</p>
                <div className="space-y-2 text-sm">
                  <DetailRow label="CNSS (18.5%)" value={result.details.partPatronale.cnss} />
                  <DetailRow label="AMO (2.26%)" value={result.details.partPatronale.amo} />
                  <DetailRow label="AT (1.13%)" value={result.details.partPatronale.at} />
                  <DetailRow label="CPF (0.30%)" value={result.details.partPatronale.cpf} />
                </div>
              </div>

              <button className="btn-secondary w-full flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" />
                Générer la déclaration CNSS
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

function DetailRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between py-2 px-3 bg-surfaceLight/30 rounded">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-mono text-white">{formatMontant(value)}</span>
    </div>
  )
}
