import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FileText,
  TrendingUp,
  TrendingDown,
  Download,
  Printer,
  Eye,
  PieChart,
  BarChart3,
  ArrowRight,
} from 'lucide-react'
import { TabNavigation } from '@/components/ui/TabNavigation'
import { formatMontant } from '@/lib/utils'
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
} from 'recharts'

export function EtatsFinanciers() {
  const [activeTab, setActiveTab] = useState('bilan')

  const tabs = [
    { id: 'bilan', label: 'Bilan', icon: <FileText className="w-4 h-4" /> },
    { id: 'cpc', label: 'CPC', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'esg', label: 'ESG', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'balance', label: 'Balance', icon: <PieChart className="w-4 h-4" /> },
  ]

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <header className="bg-surface/50 border-b border-border/50 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl font-bold text-white">États financiers</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Bilan, CPC, ESG conformes au CGNC marocain
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-secondary flex items-center gap-2">
              <Printer className="w-4 h-4" />
              Imprimer
            </button>
            <button className="btn-primary flex items-center gap-2">
              <Download className="w-4 h-4" />
              Exporter PDF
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
        {activeTab === 'bilan' && <BilanView />}
        {activeTab === 'cpc' && <CPCView />}
        {activeTab === 'esg' && <ESGView />}
        {activeTab === 'balance' && <BalanceView />}
      </div>
    </div>
  )
}

// Bilan view
function BilanView() {
  const data = {
    actif: {
      immobilisations: 850000,
      actifCirculant: 420000,
      disponibilites: 180000,
      totalActif: 1450000,
    },
    passif: {
      capitauxPropres: 680000,
      dettesFinancement: 350000,
      dettesCirculantes: 420000,
      totalPassif: 1450000,
    },
  }

  const chartData = [
    { name: 'Immobilisations', value: data.actif.immobilisations },
    { name: 'Actif circulant', value: data.actif.actifCirculant },
    { name: 'Disponibilités', value: data.actif.disponibilites },
  ]

  const COLORS = ['#C9A84C', '#4299E1', '#48BB78']

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Actif */}
        <div className="glass-card rounded-lg">
          <div className="px-6 py-4 border-b border-border/50">
            <h2 className="font-semibold text-white">ACTIF</h2>
          </div>
          <div className="p-6 space-y-3">
            <BilanRow label="Immobilisations en non-valeurs" value={0} />
            <BilanRow label="Immobilisations incorporelles" value={120000} />
            <BilanRow label="Immobilisations corporelles" value={730000} level={1} />
            <BilanRow label="Immobilisations financières" value={0} />
            <div className="border-t border-border/50 pt-3 mt-3">
              <BilanRow label="Total Actif immobilé" value={data.actif.immobilisations} bold />
            </div>
            
            <div className="pt-4">
              <BilanRow label="Stocks" value={180000} />
              <BilanRow label="Créances de l'actif circulant" value={150000} />
              <BilanRow label="Titres et valeurs de placement" value={90000} />
              <div className="border-t border-border/50 pt-3 mt-3">
                <BilanRow label="Total Actif circulant" value={data.actif.actifCirculant} bold />
              </div>
            </div>

            <div className="pt-4">
              <BilanRow label="Trésorerie - Actif" value={data.actif.disponibilites} />
            </div>

            <div className="border-t-2 border-primary pt-4 mt-4">
              <BilanRow label="TOTAL ACTIF" value={data.actif.totalActif} bold large />
            </div>
          </div>
        </div>

        {/* Passif */}
        <div className="glass-card rounded-lg">
          <div className="px-6 py-4 border-b border-border/50">
            <h2 className="font-semibold text-white">PASSIF</h2>
          </div>
          <div className="p-6 space-y-3">
            <BilanRow label="Capital social" value={500000} />
            <BilanRow label="Réserves" value={85000} />
            <BilanRow label="Résultat net de l'exercice" value={95000} />
            <div className="border-t border-border/50 pt-3 mt-3">
              <BilanRow label="Total Capitaux propres" value={data.passif.capitauxPropres} bold />
            </div>
            
            <div className="pt-4">
              <BilanRow label="Emprunts auprès des établissements de crédit" value={280000} />
              <BilanRow label="Autres dettes de financement" value={70000} />
              <div className="border-t border-border/50 pt-3 mt-3">
                <BilanRow label="Total Dettes de financement" value={data.passif.dettesFinancement} bold />
              </div>
            </div>

            <div className="pt-4">
              <BilanRow label="Fournisseurs et comptes rattachés" value={220000} />
              <BilanRow label="Autres dettes" value={200000} />
              <div className="border-t border-border/50 pt-3 mt-3">
                <BilanRow label="Total Dettes circulant" value={data.passif.dettesCirculantes} bold />
              </div>
            </div>

            <div className="border-t-2 border-primary pt-4 mt-4">
              <BilanRow label="TOTAL PASSIF" value={data.passif.totalPassif} bold large />
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="glass-card rounded-lg p-6">
        <h3 className="font-semibold text-white mb-4">Répartition de l'actif</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RechartsPieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => formatMontant(value)} />
            </RechartsPieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  )
}

// CPC View
function CPCView() {
  const data = {
    produitsExploitation: 2450000,
    chargesExploitation: 1850000,
    resultatExploitation: 600000,
    produitsFinanciers: 45000,
    chargesFinancieres: 85000,
    resultatFinancier: -40000,
    resultatNet: 425000,
  }

  const chartData = [
    { name: 'Prod. exploitation', value: data.produitsExploitation },
    { name: 'Charges exploitation', value: data.chargesExploitation },
    { name: 'Prod. financiers', value: data.produitsFinanciers },
    { name: 'Charges financières', value: data.chargesFinancieres },
  ]

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="glass-card rounded-lg">
        <div className="px-6 py-4 border-b border-border/50">
          <h2 className="font-semibold text-white">Compte de Produits et Charges (CPC)</h2>
          <p className="text-sm text-muted-foreground mt-1">Exercice 2024</p>
        </div>
        <div className="p-6 space-y-3">
          <CPCRow label="I. PRODUITS D'EXPLOITATION" value={data.produitsExploitation} bold section />
          <CPCRow label="Ventes de marchandises" value={1200000} level={1} />
          <CPCRow label="Ventes de produits" value={750000} level={1} />
          <CPCRow label="Prestations de services" value={500000} level={1} />
          
          <CPCRow label="II. CHARGES D'EXPLOITATION" value={data.chargesExploitation} bold section />
          <CPCRow label="Achats de marchandises" value={480000} level={1} />
          <CPCRow label="Achats de matières et fournitures" value={320000} level={1} />
          <CPCRow label="Autres charges externes" value={450000} level={1} />
          <CPCRow label="Charges de personnel" value={480000} level={1} />
          <CPCRow label="Charges fiscales et assimilées" value={75000} level={1} />
          <CPCRow label="Autres charges de gestion courante" value={45000} level={1} />
          
          <div className="border-t-2 border-primary pt-4 mt-4">
            <CPCRow 
              label="III. RÉSULTAT D'EXPLOITATION (I - II)" 
              value={data.resultatExploitation} 
              bold 
              large 
              positive 
            />
          </div>

          <div className="pt-6">
            <CPCRow label="IV. PRODUITS FINANCIERS" value={data.produitsFinanciers} bold section />
            <CPCRow label="Revenus de créances" value={35000} level={1} />
            <CPCRow label="Gains de change" value={10000} level={1} />
          </div>

          <div className="pt-4">
            <CPCRow label="V. CHARGES FINANCIÈRES" value={data.chargesFinancieres} bold section />
            <CPCRow label="Charges d'intérêts" value={75000} level={1} />
            <CPCRow label="Pertes de change" value={10000} level={1} />
          </div>

          <div className="border-t border-border/50 pt-4 mt-4">
            <CPCRow 
              label="VI. RÉSULTAT FINANCIER (IV - V)" 
              value={data.resultatFinancier} 
              bold 
              large 
              negative 
            />
          </div>

          <div className="border-t-2 border-primary pt-6 mt-6">
            <CPCRow 
              label="VII. RÉSULTAT NET (III + VI)" 
              value={data.resultatNet} 
              bold 
              large 
              positive 
            />
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="glass-card rounded-lg p-6">
        <h3 className="font-semibold text-white mb-4">Comparaison Produits vs Charges</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RechartsBarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2D3142" />
              <XAxis dataKey="name" stroke="#A0AEC0" fontSize={12} />
              <YAxis stroke="#A0AEC0" fontSize={12} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip formatter={(value: number) => formatMontant(value)} />
              <Bar dataKey="value" fill="#C9A84C" />
            </RechartsBarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  )
}

// ESG View
function ESGView() {
  const data = {
    produitsVentes: 2450000,
    achatsConsommes: 800000,
    valeurAjoutee: 1650000,
    ebe: 1170000,
    rex: 600000,
    resultatNet: 425000,
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="glass-card rounded-lg">
        <div className="px-6 py-4 border-b border-border/50">
          <h2 className="font-semibold text-white">État des Soldes de Gestion (ESG)</h2>
          <p className="text-sm text-muted-foreground mt-1">Exercice 2024</p>
        </div>
        <div className="p-6 space-y-4">
          <ESGRow 
            label="I. Marge commerciale sur ventes en l'état" 
            value={1650000} 
            sousValue="Ventes: {formatMontant(data.produitsVentes)} - Achats: {formatMontant(data.achatsConsommes)}"
          />
          <ESGRow 
            label="II. Production de l'exercice" 
            value={1250000}
            sousValue="Production vendue + stockée + immobilisée"
          />
          <ESGRow 
            label="III. Consommations de l'exercice" 
            value={-730000}
            sousValue="Achats consommés + Autres charges externes"
            negative
          />
          <div className="border-t-2 border-primary pt-4 mt-4">
            <ESGRow 
              label="IV. VALEUR AJOUTÉE (I + II + III)" 
              value={data.valeurAjoutee} 
              bold
            />
          </div>

          <div className="pt-6">
            <ESGRow label="Subventions d'exploitation" value={25000} />
            <ESGRow label="Impôts et taxes" value={-75000} negative />
            <ESGRow label="Charges de personnel" value={-480000} negative />
          </div>

          <div className="border-t border-border/50 pt-4 mt-4">
            <ESGRow 
              label="V. EXCÉDENT BRUT D'EXPLOITATION (EBE)" 
              value={data.ebe} 
              bold
              large
            />
          </div>

          <div className="pt-6">
            <ESGRow label="Autres produits d'exploitation" value={15000} />
            <ESGRow label="Autres charges d'exploitation" value={-45000} negative />
            <ESGRow label="Dotations aux amortissements" value={-280000} negative />
            <ESGRow label="Dotations aux provisions" value={-15000} negative />
            <ESGRow label="Reprises sur amortissements" value={45000} />
            <ESGRow label="Reprises sur provisions" value={25000} />
          </div>

          <div className="border-t border-border/50 pt-4 mt-4">
            <ESGRow 
              label="VI. RÉSULTAT D'EXPLOITATION" 
              value={data.rex} 
              bold
              large
            />
          </div>

          <div className="pt-6">
            <ESGRow label="Résultat financier" value={-40000} negative />
            <ESGRow label="Résultat non courant" value={15000} />
            <ESGRow label="Impôt sur les résultats" value={-125000} negative />
          </div>

          <div className="border-t-2 border-primary pt-6 mt-6">
            <ESGRow 
              label="VII. RÉSULTAT NET" 
              value={data.resultatNet} 
              bold
              large
              positive
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Balance View
function BalanceView() {
  const balanceData = [
    { compte: '23', label: 'Immobilisations corporelles', debit: 850000, credit: 0, solde: 850000 },
    { compte: '311', label: 'Marchandises', debit: 180000, credit: 0, solde: 180000 },
    { compte: '322', label: 'Clients', debit: 150000, credit: 0, solde: 150000 },
    { compte: '511', label: 'Banques', debit: 180000, credit: 0, solde: 180000 },
    { compte: '111', label: 'Capital social', debit: 0, credit: 500000, solde: -500000 },
    { compte: '191', label: 'Emprunts', debit: 0, credit: 350000, solde: -350000 },
    { compte: '411', label: 'Fournisseurs', debit: 0, credit: 220000, solde: -220000 },
    { compte: '611', label: 'Achats de marchandises', debit: 480000, credit: 0, solde: 480000 },
    { compte: '711', label: 'Ventes de marchandises', debit: 0, credit: 1200000, solde: -1200000 },
  ]

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="glass-card rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-border/50">
          <h2 className="font-semibold text-white">Balance générale des comptes</h2>
          <p className="text-sm text-muted-foreground mt-1">Exercice 2024</p>
        </div>
        <table className="table-base">
          <thead>
            <tr>
              <th>N° Compte</th>
              <th>Intitulé</th>
              <th className="text-right">Débit</th>
              <th className="text-right">Crédit</th>
              <th className="text-right">Solde</th>
            </tr>
          </thead>
          <tbody>
            {balanceData.map((row) => (
              <tr key={row.compte}>
                <td className="font-mono">{row.compte}</td>
                <td>{row.label}</td>
                <td className="font-mono text-right">{row.debit > 0 ? formatMontant(row.debit) : '-'}</td>
                <td className="font-mono text-right">{row.credit > 0 ? formatMontant(row.credit) : '-'}</td>
                <td className={`font-mono text-right ${row.solde > 0 ? 'text-white' : 'text-primary'}`}>
                  {formatMontant(Math.abs(row.solde))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}

// Helper components
function BilanRow({ 
  label, 
  value, 
  level = 0, 
  bold = false, 
  large = false 
}: { 
  label: string
  value: number
  level?: number
  bold?: boolean
  large?: boolean
}) {
  return (
    <div className={`flex items-center justify-between ${level > 0 ? 'pl-4' : ''}`}>
      <span className={`${bold ? 'font-semibold text-white' : 'text-muted-foreground'} ${large ? 'text-base' : 'text-sm'}`}>
        {label}
      </span>
      <span className={`font-mono ${bold ? 'font-semibold text-white' : 'text-white'} ${large ? 'text-lg' : 'text-sm'}`}>
        {formatMontant(value)}
      </span>
    </div>
  )
}

function CPCRow({ 
  label, 
  value, 
  bold = false, 
  large = false, 
  section = false,
  level = 0,
  positive = false,
  negative = false,
}: { 
  label: string
  value: number
  bold?: boolean
  large?: boolean
  section?: boolean
  level?: number
  positive?: boolean
  negative?: boolean
}) {
  const colorClass = positive ? 'text-success' : negative ? 'text-error' : 'text-white'
  
  return (
    <div className={`flex items-center justify-between ${level > 0 ? 'pl-4' : ''} ${section ? 'pt-2 pb-1' : 'py-1'}`}>
      <span className={`${bold ? 'font-semibold text-white' : 'text-muted-foreground'} ${large ? 'text-base' : 'text-sm'}`}>
        {label}
      </span>
      <span className={`font-mono ${bold ? 'font-semibold' : ''} ${large ? 'text-lg' : 'text-sm'} ${colorClass}`}>
        {formatMontant(Math.abs(value))}
      </span>
    </div>
  )
}

function ESGRow({ 
  label, 
  value, 
  bold = false, 
  large = false, 
  negative = false,
  positive = false,
  sousValue,
}: { 
  label: string
  value: number
  bold?: boolean
  large?: boolean
  negative?: boolean
  positive?: boolean
  sousValue?: string
}) {
  const colorClass = positive ? 'text-success' : negative ? 'text-error' : 'text-white'
  
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <span className={`${bold ? 'font-semibold text-white' : 'text-muted-foreground'} ${large ? 'text-base' : 'text-sm'}`}>
          {label}
        </span>
        <span className={`font-mono ${bold ? 'font-semibold' : ''} ${large ? 'text-lg' : 'text-sm'} ${colorClass}`}>
          {formatMontant(Math.abs(value))}
        </span>
      </div>
      {sousValue && (
        <p className="text-xs text-muted-foreground">{sousValue}</p>
      )}
    </div>
  )
}
