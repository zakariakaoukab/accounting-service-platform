import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Eye,
  FileText,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { mockFactures } from '@/data/mockData'
import { Facture } from '@/types'
import { formatMontant, formatDate } from '@/lib/utils'

export function Facturation() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<string>('all')
  const [filterStatut, setFilterStatut] = useState<string>('all')

  const filteredFactures = useMemo(() => {
    return mockFactures.filter(fact => {
      const matchesSearch = searchTerm === '' || 
        fact.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (fact.fournisseur && fact.fournisseur.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (fact.client && fact.client.toLowerCase().includes(searchTerm.toLowerCase()))
      
      const matchesType = filterType === 'all' || fact.type === filterType
      const matchesStatut = filterStatut === 'all' || fact.statut === filterStatut
      
      return matchesSearch && matchesType && matchesStatut
    })
  }, [searchTerm, filterType, filterStatut])

  const stats = useMemo(() => {
    const totalAchats = mockFactures
      .filter(f => f.type === 'achat')
      .reduce((sum, f) => sum + f.montantTTC, 0)
    const totalVentes = mockFactures
      .filter(f => f.type === 'vente')
      .reduce((sum, f) => sum + f.montantTTC, 0)
    const totalTVA = mockFactures
      .reduce((sum, f) => sum + f.tva, 0)
    
    return { totalAchats, totalVentes, totalTVA }
  }, [])

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <header className="bg-surface/50 border-b border-border/50 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl font-bold text-white">Facturation & Achats</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Gestion des factures fournisseurs et clients
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-secondary flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Importer PDF
            </button>
            <button className="btn-primary flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Nouvelle facture
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard
            label="Total achats"
            value={stats.totalAchats}
            icon={<TrendingDown className="w-5 h-5" />}
            color="error"
          />
          <StatCard
            label="Total ventes"
            value={stats.totalVentes}
            icon={<TrendingUp className="w-5 h-5" />}
            color="success"
          />
          <StatCard
            label="TVA totale"
            value={stats.totalTVA}
            icon={<FileText className="w-5 h-5" />}
            color="primary"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Rechercher une facture..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-base w-full pl-10"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="input-base"
            >
              <option value="all">Tous les types</option>
              <option value="achat">Achats</option>
              <option value="vente">Ventes</option>
            </select>
            <select
              value={filterStatut}
              onChange={(e) => setFilterStatut(e.target.value)}
              className="input-base"
            >
              <option value="all">Tous les statuts</option>
              <option value="brouillon">Brouillon</option>
              <option value="validee">Validée</option>
              <option value="payee">Payée</option>
              <option value="annulee">Annulée</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-lg overflow-hidden"
        >
          <table className="table-base">
            <thead>
              <tr>
                <th>N° Facture</th>
                <th>Type</th>
                <th>Tiers</th>
                <th>Date</th>
                <th className="text-right">Montant HT</th>
                <th className="text-right">TVA</th>
                <th className="text-right">Montant TTC</th>
                <th>Statut</th>
                <th>Échéance</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredFactures.map((fact) => (
                <tr key={fact.id}>
                  <td className="font-mono text-sm">{fact.numero}</td>
                  <td>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      fact.type === 'achat' 
                        ? 'bg-error/10 text-error' 
                        : 'bg-success/10 text-success'
                    }`}>
                      {fact.type === 'achat' ? 'Achat' : 'Vente'}
                    </span>
                  </td>
                  <td className="text-sm text-white">
                    {fact.type === 'achat' ? fact.fournisseur : fact.client}
                  </td>
                  <td>{formatDate(fact.date)}</td>
                  <td className="font-mono text-right">{formatMontant(fact.montantHT)}</td>
                  <td className="font-mono text-right">{formatMontant(fact.tva)}</td>
                  <td className="font-mono font-medium text-right">{formatMontant(fact.montantTTC)}</td>
                  <td>
                    <StatusBadge status={
                      fact.statut === 'payee' ? 'conforme' :
                      fact.statut === 'validee' ? 'en_cours' :
                      fact.statut === 'brouillon' ? 'en_attente' : 'en_retard'
                    } />
                  </td>
                  <td>{fact.dateEcheance ? formatDate(fact.dateEcheance) : '-'}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-surfaceLight rounded-md transition-colors">
                        <Eye className="w-4 h-4 text-muted-foreground hover:text-primary" />
                      </button>
                      <button className="p-2 hover:bg-surfaceLight rounded-md transition-colors">
                        <Download className="w-4 h-4 text-muted-foreground hover:text-primary" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredFactures.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucune facture trouvée</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

function StatCard({ 
  label, 
  value, 
  icon, 
  color 
}: { 
  label: string
  value: number
  icon: React.ReactNode
  color: 'primary' | 'success' | 'error'
}) {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary border-primary/20',
    success: 'bg-success/10 text-success border-success/20',
    error: 'bg-error/10 text-error border-error/20',
  }

  return (
    <div className={`glass-card rounded-lg p-4 border ${colorClasses[color]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold text-white mt-1">{formatMontant(value)}</p>
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  )
}
