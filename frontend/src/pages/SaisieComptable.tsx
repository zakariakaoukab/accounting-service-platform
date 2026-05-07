import { useState, useMemo, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus,
  Trash2,
  Save,
  Search,
  X,
  ChevronDown,
  Check,
  AlertCircle,
  FileText,
  Calculator,
} from 'lucide-react'
import { searchCompte, PLAN_COMPTABLE_CGNC } from '@/data/planComptable'
import { JOURNAUX_TYPES, formatMontant } from '@/lib/utils'
import { EcritureComptable, PlanComptable, JournalType } from '@/types'

interface LigneEcriture {
  id: string
  compte: string
  compteLabel?: string
  libelle: string
  debit: number
  credit: number
}

export function SaisieComptable() {
  const [lignes, setLignes] = useState<LigneEcriture[]>([
    { id: '1', compte: '', libelle: '', debit: 0, credit: 0 },
    { id: '2', compte: '', libelle: '', debit: 0, credit: 0 },
  ])
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [numeroPiece, setNumeroPiece] = useState('')
  const [journal, setJournal] = useState<JournalType>('ACHAT')
  const [showCompteSearch, setShowCompteSearch] = useState<string | null>(null)
  const [compteSearchTerm, setCompteSearchTerm] = useState('')

  // Calculate totals
  const totalDebit = useMemo(() => lignes.reduce((sum, l) => sum + l.debit, 0), [lignes])
  const totalCredit = useMemo(() => lignes.reduce((sum, l) => sum + l.credit, 0), [lignes])
  const isBalanced = Math.abs(totalDebit - totalCredit) < 0.01

  // Search accounts
  const searchedComptes = useMemo(() => {
    if (!compteSearchTerm) return []
    return searchCompte(compteSearchTerm).slice(0, 10)
  }, [compteSearchTerm])

  // Add new line
  const addLigne = useCallback(() => {
    setLignes(prev => [
      ...prev,
      { id: Date.now().toString(), compte: '', libelle: '', debit: 0, credit: 0 },
    ])
  }, [])

  // Remove line
  const removeLigne = useCallback((id: string) => {
    setLignes(prev => prev.length > 2 ? prev.filter(l => l.id !== id) : prev)
  }, [])

  // Update line
  const updateLigne = useCallback((id: string, field: keyof LigneEcriture, value: any) => {
    setLignes(prev => prev.map(l => {
      if (l.id !== id) return l
      const updated = { ...l, [field]: value }
      
      // If updating debit, reset credit and vice versa
      if (field === 'debit' && value > 0) {
        updated.credit = 0
      } else if (field === 'credit' && value > 0) {
        updated.debit = 0
      }
      
      return updated
    }))
  }, [])

  // Select account
  const selectCompte = useCallback((id: string, compte: PlanComptable) => {
    setLignes(prev => prev.map(l => 
      l.id === id 
        ? { ...l, compte: compte.numero, compteLabel: compte.intitule }
        : l
    ))
    setShowCompteSearch(null)
    setCompteSearchTerm('')
  }, [])

  // Save écriture
  const handleSave = useCallback(() => {
    if (!isBalanced) {
      alert('L\'écriture n\'est pas équilibrée. Vérifiez que Débit = Crédit.')
      return
    }

    if (lignes.some(l => !l.compte)) {
      alert('Veuillez remplir tous les comptes.')
      return
    }

    // TODO: Save to backend
    alert('Écriture comptable enregistrée avec succès!')
    
    // Reset form
    setLignes([
      { id: '1', compte: '', libelle: '', debit: 0, credit: 0 },
      { id: '2', compte: '', libelle: '', debit: 0, credit: 0 },
    ])
    setNumeroPiece('')
  }, [isBalanced, lignes])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 's') {
        e.preventDefault()
        handleSave()
      }
      if (e.key === 'Tab' && e.shiftKey) {
        // Shift+Tab handled by browser
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleSave])

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <header className="bg-surface/50 border-b border-border/50 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl font-bold text-white">Saisie comptable</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Journal des opérations - Exercice 2024
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-secondary flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Importer PDF
            </button>
            <button onClick={handleSave} className="btn-primary flex items-center gap-2">
              <Save className="w-4 h-4" />
              Enregistrer (Ctrl+S)
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Form header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-lg p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="input-base w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">N° Pièce</label>
              <input
                type="text"
                value={numeroPiece}
                onChange={(e) => setNumeroPiece(e.target.value)}
                placeholder="FAC-2024-001"
                className="input-base w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">Journal</label>
              <select
                value={journal}
                onChange={(e) => setJournal(e.target.value as JournalType)}
                className="input-base w-full"
              >
                {JOURNAUX_TYPES.map(j => (
                  <option key={j.value} value={j.value}>{j.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">Exercice</label>
              <input
                type="text"
                value="2024"
                disabled
                className="input-base w-full bg-surfaceLight/50"
              />
            </div>
          </div>
        </motion.div>

        {/* Spreadsheet-style table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-lg overflow-hidden"
        >
          <table className="table-base">
            <thead>
              <tr>
                <th className="w-12">#</th>
                <th>Compte</th>
                <th>Libellé</th>
                <th className="w-40">Débit (MAD)</th>
                <th className="w-40">Crédit (MAD)</th>
                <th className="w-12"></th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {lignes.map((ligne, index) => (
                  <motion.tr
                    key={ligne.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="border-t border-border/50"
                  >
                    <td className="text-center text-muted-foreground">{index + 1}</td>
                    <td className="relative">
                      <input
                        type="text"
                        value={ligne.compte}
                        onChange={(e) => {
                          updateLigne(ligne.id, 'compte', e.target.value)
                          setShowCompteSearch(ligne.id)
                          setCompteSearchTerm(e.target.value)
                        }}
                        onFocus={() => setShowCompteSearch(ligne.id)}
                        placeholder="N° ou mot-clé"
                        className="input-base w-full font-mono"
                      />
                      {showCompteSearch === ligne.id && searchedComptes.length > 0 && (
                        <CompteSearchDropdown
                          comptes={searchedComptes}
                          onSelect={(compte) => selectCompte(ligne.id, compte)}
                          onClose={() => setShowCompteSearch(null)}
                        />
                      )}
                      {ligne.compteLabel && (
                        <p className="text-xs text-muted-foreground mt-1 px-1">
                          {ligne.compteLabel}
                        </p>
                      )}
                    </td>
                    <td>
                      <input
                        type="text"
                        value={ligne.libelle}
                        onChange={(e) => updateLigne(ligne.id, 'libelle', e.target.value)}
                        placeholder="Description de l'opération"
                        className="input-base w-full"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        value={ligne.debit || ''}
                        onChange={(e) => updateLigne(ligne.id, 'debit', parseFloat(e.target.value) || 0)}
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        className="input-base w-full font-mono text-right"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        value={ligne.credit || ''}
                        onChange={(e) => updateLigne(ligne.id, 'credit', parseFloat(e.target.value) || 0)}
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        className="input-base w-full font-mono text-right"
                      />
                    </td>
                    <td>
                      <button
                        onClick={() => removeLigne(ligne.id)}
                        disabled={lignes.length <= 2}
                        className="p-2 hover:bg-error/10 rounded-md transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <Trash2 className="w-4 h-4 text-error" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
            <tfoot>
              <tr className="bg-surfaceLight/50 border-t-2 border-border">
                <td colSpan={3} className="px-4 py-3 font-semibold text-white">
                  Totaux
                </td>
                <td className="px-4 py-3 font-mono font-semibold text-right text-white">
                  {formatMontant(totalDebit)}
                </td>
                <td className="px-4 py-3 font-mono font-semibold text-right text-white">
                  {formatMontant(totalCredit)}
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>

          {/* Add line button */}
          <button
            onClick={addLigne}
            className="w-full py-3 flex items-center justify-center gap-2 text-muted-foreground hover:text-primary hover:bg-surfaceLight/30 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Ajouter une ligne</span>
          </button>
        </motion.div>

        {/* Balance indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`glass-card rounded-lg p-4 ${
            isBalanced ? 'border-success/20' : 'border-warning/20'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isBalanced ? (
                <Check className="w-5 h-5 text-success" />
              ) : (
                <AlertCircle className="w-5 h-5 text-warning" />
              )}
              <div>
                <p className={`font-medium ${isBalanced ? 'text-success' : 'text-warning'}`}>
                  {isBalanced ? 'Écriture équilibrée' : 'Écriture non équilibrée'}
                </p>
                {!isBalanced && (
                  <p className="text-sm text-muted-foreground">
                    Écart: {formatMontant(Math.abs(totalDebit - totalCredit))}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <div className="text-center">
                <p className="text-muted-foreground">Total Débit</p>
                <p className="font-mono font-semibold text-white">{formatMontant(totalDebit)}</p>
              </div>
              <div className="text-center">
                <p className="text-muted-foreground">Total Crédit</p>
                <p className="font-mono font-semibold text-white">{formatMontant(totalCredit)}</p>
              </div>
              <div className="text-center">
                <p className="text-muted-foreground">Différence</p>
                <p className={`font-mono font-semibold ${isBalanced ? 'text-success' : 'text-error'}`}>
                  {formatMontant(totalDebit - totalCredit)}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick help */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-lg p-4"
        >
          <div className="flex items-start gap-3">
            <Calculator className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-white">Raccourcis clavier</p>
              <div className="mt-2 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                <div><kbd className="px-2 py-1 bg-surfaceLight rounded text-xs">Ctrl+S</kbd> Enregistrer</div>
                <div><kbd className="px-2 py-1 bg-surfaceLight rounded text-xs">Tab</kbd> Champ suivant</div>
                <div><kbd className="px-2 py-1 bg-surfaceLight rounded text-xs">Entrée</kbd> Valider</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

// Account search dropdown component
function CompteSearchDropdown({
  comptes,
  onSelect,
  onClose,
}: {
  comptes: PlanComptable[]
  onSelect: (compte: PlanComptable) => void
  onClose: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="absolute z-50 top-full left-0 right-0 mt-1 bg-surface border border-border rounded-lg shadow-card max-h-60 overflow-y-auto"
    >
      {comptes.map((compte) => (
        <button
          key={compte.numero}
          onClick={() => onSelect(compte)}
          className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-surfaceLight transition-colors text-left"
        >
          <span className="font-mono text-sm text-primary w-16">{compte.numero}</span>
          <span className="text-sm text-white flex-1">{compte.intitule}</span>
          <span className="text-xs text-muted-foreground px-2 py-0.5 bg-surfaceLight rounded">
            Classe {compte.classe}
          </span>
        </button>
      ))}
    </motion.div>
  )
}
