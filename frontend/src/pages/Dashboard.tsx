import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  TrendingUp,
  Calculator,
  Users,
  FileText,
  AlertTriangle,
  Calendar,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'
import { KPICard } from '@/components/ui/KPICard'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { CardSkeleton, TableSkeleton } from '@/components/ui/Skeleton'
import { mockKPIs, mockClients, mockEcheances, mockDeclarations } from '@/data/mockData'
import { formatMontant, formatDate } from '@/lib/utils'
import { Link } from 'react-router-dom'

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export function Dashboard() {
  const [isLoading, setIsLoading] = useState(false)

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <CardSkeleton key={i} />)}
        </div>
        <TableSkeleton rows={5} />
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <header className="bg-surface/50 border-b border-border/50 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl font-bold text-white">Tableau de bord</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Vue d'ensemble de votre cabinet comptable
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{new Date().toLocaleDateString('fr-FR', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</span>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* KPIs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {mockKPIs.map((kpi, index) => (
            <motion.div key={kpi.titre} variants={itemVariants}>
              <KPICard
                title={kpi.titre}
                value={kpi.valeur}
                variation={kpi.variation}
                unit={kpi.unite}
                icon={
                  kpi.icone === 'trendingUp' ? <TrendingUp className="w-6 h-6" /> :
                  kpi.icone === 'calculator' ? <Calculator className="w-6 h-6" /> :
                  kpi.icone === 'users' ? <Users className="w-6 h-6" /> :
                  <FileText className="w-6 h-6" />
                }
                sparklineData={[30, 45, 35, 50, 40, 60, 55, 70, 65, 80]}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent clients */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 glass-card rounded-lg"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
              <h2 className="font-semibold text-white">Dossiers clients récents</h2>
              <Link to="/clients" className="text-sm text-primary hover:underline flex items-center gap-1">
                Voir tout <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="divide-y divide-border/50">
              {mockClients.slice(0, 5).map((client) => (
                <Link
                  key={client.id}
                  to={`/clients/${client.id}`}
                  className="flex items-center justify-between px-6 py-4 hover:bg-surfaceLight/50 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-white truncate">{client.raisonSociale}</p>
                    <p className="text-sm text-muted-foreground">
                      {client.formeJuridique} • {client.ville}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <StatusBadge status={client.statut} />
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Alerts & calendar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-6"
          >
            {/* Alerts */}
            <div className="glass-card rounded-lg">
              <div className="flex items-center gap-2 px-6 py-4 border-b border-border/50">
                <AlertTriangle className="w-5 h-5 text-warning" />
                <h2 className="font-semibold text-white">Alertes</h2>
              </div>
              <div className="p-4 space-y-3">
                {mockDeclarations.filter(d => d.statut === 'en_retard').map((dec) => (
                  <div key={dec.id} className="flex items-start gap-3 p-3 rounded-lg bg-error/5 border border-error/10">
                    <AlertCircle className="w-4 h-4 text-error mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-white">{dec.type} - {dec.periode}</p>
                      <p className="text-xs text-muted-foreground">
                        Échéance: {formatDate(dec.dateEcheance)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming deadlines */}
            <div className="glass-card rounded-lg">
              <div className="flex items-center gap-2 px-6 py-4 border-b border-border/50">
                <Clock className="w-5 h-5 text-primary" />
                <h2 className="font-semibold text-white">Prochaines échéances</h2>
              </div>
              <div className="p-4 space-y-3">
                {mockEcheances.slice(0, 4).map((ech, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-surfaceLight/30">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      ech.statut === 'en_retard' ? 'bg-error/10 text-error' :
                      ech.statut === 'en_cours' ? 'bg-warning/10 text-warning' :
                      'bg-primary/10 text-primary'
                    }`}>
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{ech.label}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(ech.date)}</p>
                    </div>
                    <StatusBadge status={
                      ech.statut === 'en_retard' ? 'en_retard' :
                      ech.statut === 'en_cours' ? 'en_attente' : 'en_cours'
                    } />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Progress section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card rounded-lg"
        >
          <div className="px-6 py-4 border-b border-border/50">
            <h2 className="font-semibold text-white">Avancement des dossiers</h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockClients.slice(0, 4).map((client) => (
              <div key={client.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-white truncate">{client.raisonSociale}</p>
                  <span className="text-xs text-muted-foreground">{client.exerciceEnCours}</span>
                </div>
                <ProgressBar
                  value={client.statut === 'cloture' ? 100 : client.statut === 'en_cours' ? 65 : 30}
                  max={100}
                  color={
                    client.statut === 'cloture' ? 'success' :
                    client.statut === 'en_cours' ? 'primary' : 'warning'
                  }
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
