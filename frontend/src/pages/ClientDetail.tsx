import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  Building2,
  FileText,
  Calculator,
  FileCheck,
  FolderOpen,
  Clock,
  MapPin,
  Phone,
  Mail,
  Copy,
} from 'lucide-react'
import { TabNavigation } from '@/components/ui/TabNavigation'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { mockClients, mockEcritures, mockDeclarations } from '@/data/mockData'
import { formatDate, formatMontant } from '@/lib/utils'

export function ClientDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('infos')

  const client = mockClients.find(c => c.id === id)
  
  if (!client) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-muted-foreground">Client non trouvé</p>
      </div>
    )
  }

  const clientEcritures = mockEcritures.filter(e => e.clientId === id)
  const clientDeclarations = mockDeclarations.filter(d => d.clientId === id)

  const tabs = [
    { id: 'infos', label: 'Informations', icon: <Building2 className="w-4 h-4" /> },
    { id: 'saisie', label: 'Saisie comptable', icon: <FileText className="w-4 h-4" /> },
    { id: 'declarations', label: 'Déclarations', icon: <FileCheck className="w-4 h-4" /> },
    { id: 'documents', label: 'Documents', icon: <FolderOpen className="w-4 h-4" /> },
    { id: 'historique', label: 'Historique', icon: <Clock className="w-4 h-4" /> },
  ]

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <header className="bg-surface/50 border-b border-border/50 px-6 py-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <button
              onClick={() => navigate('/clients')}
              className="p-2 hover:bg-surfaceLight rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-muted-foreground" />
            </button>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="font-serif text-2xl font-bold text-white">{client.raisonSociale}</h1>
                <StatusBadge status={client.statut} />
              </div>
              <p className="text-muted-foreground mt-1">
                {client.formeJuridique.replace('_', ' ')} • {client.secteurActivite}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-secondary">
              Modifier
            </button>
            <button className="btn-primary">
              Nouvelle écriture
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="px-6 py-4 border-b border-border/50">
        <TabNavigation tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'infos' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Identifiants */}
            <div className="lg:col-span-2 glass-card rounded-lg">
              <div className="px-6 py-4 border-b border-border/50">
                <h2 className="font-semibold text-white">Identifiants fiscaux</h2>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <InfoField
                  label="ICE"
                  value={client.ice}
                  onCopy={() => copyToClipboard(client.ice)}
                />
                <InfoField
                  label="Identifiant fiscal"
                  value={client.if}
                  onCopy={() => copyToClipboard(client.if)}
                />
                <InfoField
                  label="Registre de commerce"
                  value={client.rc}
                  onCopy={() => copyToClipboard(client.rc)}
                />
                <InfoField
                  label="CNSS"
                  value={client.cnss}
                  onCopy={() => copyToClipboard(client.cnss)}
                />
                <InfoField
                  label="Patente"
                  value={client.patente}
                  onCopy={() => copyToClipboard(client.patente)}
                />
                <InfoField
                  label="Code NAF"
                  value={client.codeNAF}
                />
              </div>
            </div>

            {/* Contact & Progress */}
            <div className="space-y-6">
              <div className="glass-card rounded-lg">
                <div className="px-6 py-4 border-b border-border/50">
                  <h2 className="font-semibold text-white">Coordonnées</h2>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-white">{client.adresse}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                    <p className="text-sm text-white">{client.telephone}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                    <p className="text-sm text-white">{client.email}</p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-lg">
                <div className="px-6 py-4 border-b border-border/50">
                  <h2 className="font-semibold text-white">Avancement exercice {client.exerciceEnCours}</h2>
                </div>
                <div className="p-6">
                  <ProgressBar value={65} max={100} color="primary" />
                  <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-semibold text-white">{clientEcritures.length}</p>
                      <p className="text-xs text-muted-foreground">Écritures</p>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-white">{clientDeclarations.length}</p>
                      <p className="text-xs text-muted-foreground">Déclarations</p>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-white">0</p>
                      <p className="text-xs text-muted-foreground">Documents</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'saisie' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-lg"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
              <h2 className="font-semibold text-white">Écritures comptables</h2>
              <button className="btn-primary flex items-center gap-2">
                <span>Nouvelle écriture</span>
              </button>
            </div>
            <table className="table-base">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>N° Pièce</th>
                  <th>Journal</th>
                  <th>Compte</th>
                  <th>Libellé</th>
                  <th>Débit</th>
                  <th>Crédit</th>
                </tr>
              </thead>
              <tbody>
                {clientEcritures.map((ecriture) => (
                  <tr key={ecriture.id}>
                    <td>{formatDate(ecriture.date)}</td>
                    <td className="font-mono text-sm">{ecriture.numeroPiece}</td>
                    <td>
                      <span className="px-2 py-1 bg-surfaceLight rounded text-xs">
                        {ecriture.journal}
                      </span>
                    </td>
                    <td className="font-mono text-sm">{ecriture.compte}</td>
                    <td>{ecriture.libelle}</td>
                    <td className="font-mono text-right">{ecriture.debit > 0 ? formatMontant(ecriture.debit) : '-'}</td>
                    <td className="font-mono text-right">{ecriture.credit > 0 ? formatMontant(ecriture.credit) : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}

        {activeTab === 'declarations' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-lg"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
              <h2 className="font-semibold text-white">Déclarations</h2>
              <button className="btn-primary">Nouvelle déclaration</button>
            </div>
            <table className="table-base">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Période</th>
                  <th>Échéance</th>
                  <th>Montant</th>
                  <th>Statut</th>
                  <th>Date dépôt</th>
                </tr>
              </thead>
              <tbody>
                {clientDeclarations.map((dec) => (
                  <tr key={dec.id}>
                    <td>
                      <span className="px-2 py-1 bg-surfaceLight rounded text-sm">
                        {dec.type}
                      </span>
                    </td>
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
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}

        {activeTab === 'documents' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center py-20"
          >
            <div className="text-center">
              <FolderOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Aucun document</h3>
              <p className="text-muted-foreground mb-4">
                Les documents justificatifs apparaîtront ici
              </p>
              <button className="btn-primary">Importer des documents</button>
            </div>
          </motion.div>
        )}

        {activeTab === 'historique' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-lg p-6"
          >
            <h2 className="font-semibold text-white mb-4">Historique des exercices</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-surfaceLight/30 rounded-lg">
                <div className="w-3 h-3 bg-primary rounded-full" />
                <div className="flex-1">
                  <p className="font-medium text-white">Exercice 2024</p>
                  <p className="text-sm text-muted-foreground">En cours</p>
                </div>
                <StatusBadge status="en_cours" />
              </div>
              <div className="flex items-center gap-4 p-4 bg-surfaceLight/30 rounded-lg">
                <div className="w-3 h-3 bg-success rounded-full" />
                <div className="flex-1">
                  <p className="font-medium text-white">Exercice 2023</p>
                  <p className="text-sm text-muted-foreground">Clôturé</p>
                </div>
                <StatusBadge status="conforme" />
              </div>
              <div className="flex items-center gap-4 p-4 bg-surfaceLight/30 rounded-lg">
                <div className="w-3 h-3 bg-success rounded-full" />
                <div className="flex-1">
                  <p className="font-medium text-white">Exercice 2022</p>
                  <p className="text-sm text-muted-foreground">Clôturé</p>
                </div>
                <StatusBadge status="conforme" />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

function InfoField({ label, value, onCopy }: { label: string; value: string; onCopy?: () => void }) {
  return (
    <div>
      <label className="text-sm text-muted-foreground">{label}</label>
      <div className="flex items-center gap-2 mt-1">
        <p className="font-mono text-sm text-white">{value}</p>
        {onCopy && (
          <button onClick={onCopy} className="p-1 hover:bg-surfaceLight rounded">
            <Copy className="w-3.5 h-3.5 text-muted-foreground" />
          </button>
        )}
      </div>
    </div>
  )
}
