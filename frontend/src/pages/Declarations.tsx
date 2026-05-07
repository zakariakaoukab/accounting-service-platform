import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Calendar,
  Filter,
  Download,
  CheckCircle,
  AlertCircle,
  Clock,
  FileText,
  Search,
} from 'lucide-react'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { mockDeclarations } from '@/data/mockData'
import { Declaration } from '@/types'
import { formatMontant, formatDate } from '@/lib/utils'

export function Declarations() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<string>('all')
  const [filterStatut, setFilterStatut] = useState<string>('all')

  const filteredDeclarations = useMemo(() => {
    return mockDeclarations.filter(dec => {
      const matchesSearch = searchTerm === '' || 
        dec.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dec.periode.includes(searchTerm)
      
      const matchesType = filterType === 'all' || dec.type === filterType
      const matchesStatut = filterStatut === 'all' || dec.statut === filterStatut
      
      return matchesSearch && matchesType && matchesStatut
    })
  }, [searchTerm, filterType, filterStatut])

  const typeCounts = useMemo(() => {
    return mockDeclarations.reduce((acc, dec) => {
      acc[dec.type] = (acc[dec.type] || 0) + 1
      return acc
    }, {} as Record<string, number>)
  }, [])

  const statutCounts = useMemo(() => ({
    all: mockDeclarations.length,
    a_venir: mockDeclarations.filter(d => d.statut === 'a_venir').length,
    en_cours: mockDeclarations.filter(d => d.statut === 'en_cours').length,
    deposee: mockDeclarations.filter(d => d.statut === 'deposee').length,
    en_retard: mockDeclarations.filter(d => d.statut === 'en_retard').length,
  }), [])

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <header className="bg-surface/50 border-b border-border/50 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl font-bold text-white">Gestion des déclarations</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Suivi des échéances fiscales et sociales
            </p>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Nouvelle déclaration
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <SummaryCard
            label="À venir"
            count={statutCounts.a_venir}
            icon={<Clock className="w-5 h-5" />}
            color="info"
          />
          <SummaryCard
            label="En cours"
            count={statutCounts.en_cours}
            icon={<Calendar className="w-5 h-5" />}
            color="warning"
          />
          <SummaryCard
            label="Déposées"
            count={statutCounts.deposee}
            icon={<CheckCircle className="w-5 h-5" />}
            color="success"
          />
          <SummaryCard
            label="En retard"
            count={statutCounts.en_retard}
            icon={<AlertCircle className="w-5 h-5" />}
            color="error"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Rechercher..."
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
              {Object.keys(typeCounts).map(type => (
                <option key={type} value={type}>{type} ({typeCounts[type]})</option>
              ))}
            </select>
            <select
              value={filterStatut}
              onChange={(e) => setFilterStatut(e.target.value)}
              className="input-base"
            >
              <option value="all">Tous les statuts</option>
              <option value="a_venir">À venir ({statutCounts.a_venir})</option>
              <option value="en_cours">En cours ({statutCounts.en_cours})</option>
              <option value="deposee">Déposée ({statutCounts.deposee})</option>
              <option value="en_retard">En retard ({statutCounts.en_retard})</option>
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
                <th>Type</th>
                <th>Client</th>
                <th>Période</th>
                <th>Échéance</th>
                <th>Montant</th>
                <th>Statut</th>
                <th>Date dépôt</th>
                <th>Référence</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredDeclarations.map((dec) => (
                <tr key={dec.id}>
                  <td>
                    <span className="px-2 py-1 bg-surfaceLight rounded text-sm font-medium">
                      {dec.type}
                    </span>
                  </td>
                  <td className="text-sm text-white">Client #{dec.clientId}</td>
                  <td>{dec.periode}</td>
                  <td>{formatDate(dec.dateEcheance)}</td>
                  <td className="font-mono font-medium">{formatMontant(dec.montant)}</td>
                  <td>
                    <StatusBadge status={
                      dec.statut === 'en_retard' ? 'en_retard' :
                      dec.statut === 'en_cours' ? 'en_attente' :
                      dec.statut === 'deposee' ? 'conforme' : 'en_cours'
                    } />
                  </td>
                  <td>{dec.dateDepot ? formatDate(dec.dateDepot) : '-'}</td>
                  <td className="font-mono text-sm">{dec.reference || '-'}</td>
                  <td>
                    <button className="p-2 hover:bg-surfaceLight rounded-md transition-colors">
                      <FileText className="w-4 h-4 text-muted-foreground hover:text-primary" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredDeclarations.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucune déclaration trouvée</p>
            </div>
          )}
        </motion.div>

        {/* Calendar view */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-lg p-6"
        >
          <h3 className="font-semibold text-white mb-4">Calendrier des échéances</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockDeclarations
              .sort((a, b) => new Date(a.dateEcheance).getTime() - new Date(b.dateEcheance).getTime())
              .slice(0, 6)
              .map((dec) => (
                <div key={dec.id} className="p-4 bg-surfaceLight/30 rounded-lg border border-border/50">
                  <div className="flex items-start justify-between mb-2">
                    <span className="px-2 py-1 bg-surfaceLight rounded text-xs font-medium">
                      {dec.type}
                    </span>
                    <StatusBadge status={
                      dec.statut === 'en_retard' ? 'en_retard' :
                      dec.statut === 'en_cours' ? 'en_attente' :
                      dec.statut === 'deposee' ? 'conforme' : 'en_cours'
                    } />
                  </div>
                  <p className="text-sm text-white font-medium mt-3">Période: {dec.periode}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Échéance: {formatDate(dec.dateEcheance)}
                  </p>
                  <p className="text-sm font-mono text-primary mt-2">
                    {formatMontant(dec.montant)}
                  </p>
                </div>
              ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function SummaryCard({ 
  label, 
  count, 
  icon, 
  color 
}: { 
  label: string
  count: number
  icon: React.ReactNode
  color: 'info' | 'warning' | 'success' | 'error'
}) {
  const colorClasses = {
    info: 'bg-info/10 text-info border-info/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    success: 'bg-success/10 text-success border-success/20',
    error: 'bg-error/10 text-error border-error/20',
  }

  return (
    <div className={`glass-card rounded-lg p-4 border ${colorClasses[color]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold text-white mt-1">{count}</p>
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  )
}
