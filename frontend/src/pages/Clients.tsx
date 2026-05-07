import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Search, Plus, Filter, Upload, Download, ChevronRight, Eye } from 'lucide-react'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { mockClients } from '@/data/mockData'
import { Client } from '@/types'
import { formatDate } from '@/lib/utils'

export function Clients() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatut, setFilterStatut] = useState<string>('all')
  const [showFilters, setShowFilters] = useState(false)

  const filteredClients = useMemo(() => {
    return mockClients.filter(client => {
      const matchesSearch = searchTerm === '' || 
        client.raisonSociale.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.ice.includes(searchTerm) ||
        client.ville.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesStatut = filterStatut === 'all' || client.statut === filterStatut
      
      return matchesSearch && matchesStatut
    })
  }, [searchTerm, filterStatut])

  const statutCounts = useMemo(() => ({
    all: mockClients.length,
    en_cours: mockClients.filter(c => c.statut === 'en_cours').length,
    cloture: mockClients.filter(c => c.statut === 'cloture').length,
    en_retard: mockClients.filter(c => c.statut === 'en_retard').length,
  }), [])

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <header className="bg-surface/50 border-b border-border/50 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl font-bold text-white">Gestion des clients</h1>
            <p className="text-muted-foreground text-sm mt-1">
              {mockClients.length} dossiers au total
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-secondary flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Importer CSV
            </button>
            <button className="btn-secondary flex items-center gap-2">
              <Download className="w-4 h-4" />
              Exporter
            </button>
            <button className="btn-primary flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Nouveau client
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Search and filters */}
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Rechercher par raison sociale, ICE, ville..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-base w-full pl-10"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn-secondary flex items-center gap-2 ${showFilters ? 'border-primary/50' : ''}`}
          >
            <Filter className="w-4 h-4" />
            Filtres
          </button>
        </div>

        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="glass-card rounded-lg p-4"
          >
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-white">Statut:</span>
              <div className="flex gap-2">
                {[
                  { value: 'all', label: 'Tous', count: statutCounts.all },
                  { value: 'en_cours', label: 'En cours', count: statutCounts.en_cours },
                  { value: 'cloture', label: 'Clôturé', count: statutCounts.cloture },
                  { value: 'en_retard', label: 'En retard', count: statutCounts.en_retard },
                ].map((stat) => (
                  <button
                    key={stat.value}
                    onClick={() => setFilterStatut(stat.value)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      filterStatut === stat.value
                        ? 'bg-primary/10 text-primary border border-primary/20'
                        : 'bg-surfaceLight text-muted-foreground hover:text-white'
                    }`}
                  >
                    {stat.label} ({stat.count})
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-lg overflow-hidden"
        >
          <table className="table-base">
            <thead>
              <tr>
                <th>Raison sociale</th>
                <th>Forme juridique</th>
                <th>ICE</th>
                <th>Ville</th>
                <th>Exercice</th>
                <th>Statut</th>
                <th>Dernière modification</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map((client) => (
                <tr key={client.id} className="cursor-pointer">
                  <td>
                    <div>
                      <p className="font-medium text-white">{client.raisonSociale}</p>
                      <p className="text-sm text-muted-foreground">{client.secteurActivite}</p>
                    </div>
                  </td>
                  <td>
                    <span className="px-2 py-1 bg-surfaceLight rounded text-sm">
                      {client.formeJuridique.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="font-mono text-sm">{client.ice}</td>
                  <td>{client.ville}</td>
                  <td>{client.exerciceEnCours}</td>
                  <td><StatusBadge status={client.statut} /></td>
                  <td className="text-sm text-muted-foreground">{formatDate(client.dateModification)}</td>
                  <td>
                    <button
                      onClick={() => navigate(`/clients/${client.id}`)}
                      className="p-2 hover:bg-surfaceLight rounded-md transition-colors"
                    >
                      <Eye className="w-4 h-4 text-muted-foreground hover:text-primary" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredClients.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun client trouvé</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
