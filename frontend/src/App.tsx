import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Dashboard } from './pages/Dashboard'
import { Clients } from './pages/Clients'
import { ClientDetail } from './pages/ClientDetail'
import { SaisieComptable } from './pages/SaisieComptable'
import { CalculsFiscaux } from './pages/CalculsFiscaux'
import { EtatsFinanciers } from './pages/EtatsFinanciers'
import { Declarations } from './pages/Declarations'
import { Facturation } from './pages/Facturation'
import { Parametres } from './pages/Parametres'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/clients/:id" element={<ClientDetail />} />
        <Route path="/saisie" element={<SaisieComptable />} />
        <Route path="/saisie/:clientId" element={<SaisieComptable />} />
        <Route path="/calculs-fiscaux" element={<CalculsFiscaux />} />
        <Route path="/etats-financiers" element={<EtatsFinanciers />} />
        <Route path="/declarations" element={<Declarations />} />
        <Route path="/facturation" element={<Facturation />} />
        <Route path="/parametres" element={<Parametres />} />
      </Routes>
    </Layout>
  )
}

export default App
