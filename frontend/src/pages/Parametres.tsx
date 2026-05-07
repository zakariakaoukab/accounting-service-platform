import { useState } from 'react'
import { motion } from 'framer-motion'
import { Building2, Users, BookOpen, Bell, Save } from 'lucide-react'
import { TabNavigation } from '@/components/ui/TabNavigation'

export function Parametres() {
  const [activeTab, setActiveTab] = useState('cabinet')

  const tabs = [
    { id: 'cabinet', label: 'Cabinet', icon: <Building2 className="w-4 h-4" /> },
    { id: 'utilisateurs', label: 'Utilisateurs', icon: <Users className="w-4 h-4" /> },
    { id: 'plan-comptable', label: 'Plan comptable', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
  ]

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <header className="bg-surface/50 border-b border-border/50 px-6 py-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-white">Paramètres</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Configuration du cabinet et des préférences
          </p>
        </div>
      </header>

      {/* Tabs */}
      <div className="px-6 py-4 border-b border-border/50">
        <TabNavigation tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'cabinet' && <CabinetSettings />}
        {activeTab === 'utilisateurs' && <UtilisateursSettings />}
        {activeTab === 'plan-comptable' && <PlanComptableSettings />}
        {activeTab === 'notifications' && <NotificationsSettings />}
      </div>
    </div>
  )
}

function CabinetSettings() {
  const [formData, setFormData] = useState({
    nom: 'Cabinet Alami Comptabilité',
    adresse: '45 Bd Zerktouni, Casablanca',
    ville: 'Casablanca',
    telephone: '+212 5 22 45 67 89',
    email: 'contact@cabinet-alami.ma',
    ice: '001234567000089',
    numeroOrdre: 'ORD-12345',
  })

  const handleSave = () => {
    alert('Informations du cabinet enregistrées')
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
      <div className="glass-card rounded-lg p-6">
        <h2 className="font-semibold text-white mb-6">Informations du cabinet</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white mb-2">Nom du cabinet</label>
            <input
              type="text"
              value={formData.nom}
              onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
              className="input-base w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-2">Adresse</label>
            <input
              type="text"
              value={formData.adresse}
              onChange={(e) => setFormData({ ...formData, adresse: e.target.value })}
              className="input-base w-full"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">Ville</label>
              <input
                type="text"
                value={formData.ville}
                onChange={(e) => setFormData({ ...formData, ville: e.target.value })}
                className="input-base w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">Téléphone</label>
              <input
                type="text"
                value={formData.telephone}
                onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                className="input-base w-full"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="input-base w-full"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">ICE</label>
              <input
                type="text"
                value={formData.ice}
                onChange={(e) => setFormData({ ...formData, ice: e.target.value })}
                className="input-base w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">N° Ordre des comptables</label>
              <input
                type="text"
                value={formData.numeroOrdre}
                onChange={(e) => setFormData({ ...formData, numeroOrdre: e.target.value })}
                className="input-base w-full"
              />
            </div>
          </div>
          <button onClick={handleSave} className="btn-primary flex items-center gap-2 mt-4">
            <Save className="w-4 h-4" />
            Enregistrer
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function UtilisateursSettings() {
  const utilisateurs = [
    { id: 1, nom: 'Mohammed Alami', email: 'm.alami@cabinet.ma', role: 'Comptable principal' },
    { id: 2, nom: 'Fatima Benali', email: 'f.benali@cabinet.ma', role: 'Assistant comptable' },
    { id: 3, nom: 'Ahmed Idrissi', email: 'a.idrissi@cabinet.ma', role: 'Assistant comptable' },
  ]

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="glass-card rounded-lg">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
          <h2 className="font-semibold text-white">Utilisateurs du cabinet</h2>
          <button className="btn-primary">Ajouter un utilisateur</button>
        </div>
        <table className="table-base">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Email</th>
              <th>Rôle</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {utilisateurs.map((user) => (
              <tr key={user.id}>
                <td className="text-white">{user.nom}</td>
                <td>{user.email}</td>
                <td>
                  <span className="px-2 py-1 bg-surfaceLight rounded text-sm">{user.role}</span>
                </td>
                <td>
                  <button className="text-sm text-primary hover:underline">Modifier</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}

function PlanComptableSettings() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="glass-card rounded-lg p-6">
        <h2 className="font-semibold text-white mb-4">Plan comptable personnalisé</h2>
        <p className="text-muted-foreground mb-4">
          Le plan comptable marocain (CGNC) est préconfiguré. Vous pouvez ajouter des comptes personnalisés.
        </p>
        <button className="btn-primary">Ajouter un compte</button>
      </div>
    </motion.div>
  )
}

function NotificationsSettings() {
  const [notifications, setNotifications] = useState({
    echeances: true,
    retard: true,
    modifications: false,
    rapports: true,
  })

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
      <div className="glass-card rounded-lg p-6">
        <h2 className="font-semibold text-white mb-6">Préférences de notification</h2>
        <div className="space-y-4">
          <NotificationToggle
            label="Alertes d'échéances"
            description="Recevoir une notification 7 jours avant chaque échéance"
            enabled={notifications.echeances}
            onChange={() => setNotifications({ ...notifications, echeances: !notifications.echeances })}
          />
          <NotificationToggle
            label="Alertes de retard"
            description="Notification immédiate en cas de dépassement d'échéance"
            enabled={notifications.retard}
            onChange={() => setNotifications({ ...notifications, retard: !notifications.retard })}
          />
          <NotificationToggle
            label="Modifications des dossiers"
            description="Notification lors de modifications importantes des dossiers"
            enabled={notifications.modifications}
            onChange={() => setNotifications({ ...notifications, modifications: !notifications.modifications })}
          />
          <NotificationToggle
            label="Rapports hebdomadaires"
            description="Résumé hebdomadaire de l'activité du cabinet"
            enabled={notifications.rapports}
            onChange={() => setNotifications({ ...notifications, rapports: !notifications.rapports })}
          />
        </div>
      </div>
    </motion.div>
  )
}

function NotificationToggle({
  label,
  description,
  enabled,
  onChange,
}: {
  label: string
  description: string
  enabled: boolean
  onChange: () => void
}) {
  return (
    <div className="flex items-center justify-between p-4 bg-surfaceLight/30 rounded-lg">
      <div>
        <p className="font-medium text-white">{label}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <button
        onClick={onChange}
        className={`relative w-12 h-6 rounded-full transition-colors ${
          enabled ? 'bg-primary' : 'bg-surfaceLight'
        }`}
      >
        <div
          className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
            enabled ? 'left-7' : 'left-1'
          }`}
        />
      </button>
    </div>
  )
}
