# ComptaMaroc Pro - Guide d'installation et documentation

## 🎯 Vue d'ensemble

ComptaMaroc Pro est une plateforme web complète destinée aux comptables marocains pour automatiser la saisie comptable, les calculs fiscaux et la gestion des dossiers clients. La plateforme respecte le Code Général de Normalisation Comptable (CGNC) du Maroc et les obligations fiscales locales.

## 🏗️ Architecture

```
compta-maroc-pro/
├── frontend/                 # React 18 + TypeScript + Vite
│   ├── src/
│   │   ├── components/      # Composants UI réutilisables
│   │   ├── contexts/        # Contextes React (Auth)
│   │   ├── data/            # Données mock et plan comptable
│   │   ├── lib/             # Utilitaires et API client
│   │   ├── pages/           # Pages principales
│   │   ├── types/           # Types TypeScript
│   │   └── index.css        # Styles Tailwind
│   └── package.json
├── backend/                  # Node.js + Express + TypeScript
│   ├── prisma/              # Schéma de base de données
│   ├── src/
│   │   ├── controllers/     # Contrôleurs Express
│   │   ├── routes/          # Routes API
│   │   ├── services/        # Logique métier
│   │   ├── middleware/      # Auth, erreurs
│   │   └── utils/           # Utilitaires
│   └── package.json
└── package.json             # Workspace root
```

## 🚀 Installation rapide

### Prérequis
- Node.js 18+ 
- PostgreSQL 14+
- npm ou yarn



### 2. Installer les dépendances
```bash
npm run install:all
```

Ou individuellement:
```bash
npm install
cd frontend && npm install
cd ../backend && npm install
```

### 3. Configurer la base de données

```bash
cd backend
copy .env.example .env
# Modifier DATABASE_URL dans .env avec vos credentials PostgreSQL
```

Exemple de DATABASE_URL:
```
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/comptamaroc?schema=public"
```

### 4. Initialiser la base de données
```bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
```

### 5. Lancer en développement

**Option 1: Tout lancer simultanément**
```bash
# Depuis la racine
npm run dev
```

**Option 2: Lancer séparément**
```bash
# Terminal 1 - Frontend
cd frontend
npm run dev

# Terminal 2 - Backend
cd backend
npm run dev
```

### 6. Accéder à l'application
- Frontend: http://localhost:3000
- Backend API: http://localhost:4000
- Prisma Studio (DB Viewer): `npm run prisma:studio` dans backend

## 📚 Modules implémentés

### 1. Tableau de bord (Dashboard)
**Fichier**: `frontend/src/pages/Dashboard.tsx`

**Fonctionnalités**:
- KPIs animées avec sparklines (CA, TVA, résultat, dossiers)
- Liste des clients récents avec statuts colorés
- Alertes et notifications
- Calendrier des échéances fiscales
- Barres de progression par dossier

### 2. Gestion des Clients
**Fichiers**: `frontend/src/pages/Clients.tsx`, `ClientDetail.tsx`

**Fonctionnalités**:
- Tableau filtrable et triable
- Recherche par raison sociale, ICE, ville
- Import/Export CSV
- Fiche client complète (ICE, IF, RC, CNSS, patente)
- Onglets: Infos, Saisie, Déclarations, Documents, Historique
- Statuts visuels: En cours (bleu), Clôturé (vert), En retard (rouge)

### 3. Saisie Comptable
**Fichier**: `frontend/src/pages/SaisieComptable.tsx`

**Fonctionnalités**:
- Tableau interactif style spreadsheet
- Auto-complétion des comptes CGNC (recherche par numéro ou mot-clé)
- Contrôle d'équilibre débit/crédit en temps réel
- Indicateur visuel de balance
- Raccourcis clavier (Ctrl+S, Tab, Entrée)
- Journaux: Achat, Vente, Banque, Caisse, OD
- Plan comptable marocain complet (classes 1-7)

### 4. Calculs Fiscaux
**Fichier**: `frontend/src/pages/CalculsFiscaux.tsx`

**Fonctionnalités**:
- **TVA**: Calcul TVA collectée - récupérable, taux 20%, 14%, 10%, 7%
- **IS**: Impôt sur les Sociétés avec barème progressif (10%, 20%, 31%)
- **IR**: Impôt sur le Revenu avec abattement 20% et tranches progressives
- **CNSS**: Cotisations salariales et patronales avec plafond 6000 MAD

**Conformité fiscale**:
```typescript
// Taux IS 2024 (Loi de finances)
0 - 300 000 MAD:     10%
300 000 - 1M MAD:    20%
> 1M MAD:            31%

// Barème IR 2024
0 - 40 000 MAD:      0%
40 000 - 55 000 MAD: 10%
55 000 - 70 000 MAD: 20%
70 000 - 85 000 MAD: 30%
85 000 - 180 000 MAD: 34%
> 180 000 MAD:       38%

// CNSS 2024
Plafond mensuel: 6000 MAD
Salarial: CNSS 4.48% + AMO 2.26% + FIM 0.40% = 7.14%
Patronal: CNSS 18.5% + AMO 2.26% + AT 1.13% + CPF 0.30% = 22.19%
```

### 5. États Financiers
**Fichier**: `frontend/src/pages/EtatsFinanciers.tsx`

**Fonctionnalités**:
- **Bilan comptable**: Actif/Passif conforme CGNC
- **CPC**: Compte de Produits et Charges
- **ESG**: État des Soldes de Gestion (EBE, REX, résultat net)
- **Balance**: Balance générale des comptes
- Visualisations graphiques avec Recharts
- Export PDF/Excel (placeholder)

### 6. Gestion des Déclarations
**Fichier**: `frontend/src/pages/Declarations.tsx`

**Fonctionnalités**:
- Suivi par type: TVA, IS, IR, CNSS, DAS, Taxe professionnelle
- Statuts: À venir, En cours, Déposée, En retard
- Calendrier des échéances
- Vue synthétique avec compteurs

### 7. Facturation
**Fichier**: `frontend/src/pages/Facturation.tsx`

**Fonctionnalités**:
- Factures d'achat et de vente
- Calcul automatique TVA
- Statuts: Brouillon, Validée, Payée, Annulée
- Statistiques totaux achats/ventes/TVA
- Import PDF (placeholder)

### 8. Paramètres
**Fichier**: `frontend/src/pages/Parametres.tsx`

**Fonctionnalités**:
- Informations du cabinet
- Gestion des utilisateurs
- Plan comptable personnalisé
- Préférences de notification

## 🎨 Design System

### Palette de couleurs
```css
/* Financial Dark Luxury */
background: #0F1117         /* Fond principal */
surface: #1A1D27            /* Cards */
surfaceLight: #252836       /* Éléments secondaires */
border: #2D3142             /* Bordures */

primary: #C9A84C            /* Or - inspiration zellige */
primary-hover: #B8953F
primary-light: #E8D5A3

success: #48BB78            /* Vert - conforme */
warning: #ED8936            /* Orange - en attente */
error: #F56565              /* Rouge - en retard */
info: #4299E1               /* Bleu - en cours */
```

### Typographie
- **Titres**: Fraunces (serif)
- **Corps**: Plus Jakarta Sans (sans-serif)

### Composants réutilisables
- `KPICard`: Indicateurs avec sparklines
- `StatusBadge`: Statuts colorés avec icônes
- `ProgressBar`: Barres de progression
- `Modal`: Fenêtres modales animées
- `TabNavigation`: Onglets animés
- `Skeleton`: Loaders squelette

## 🔐 Authentification

Le système utilise JWT avec des rôles:
- **ADMIN**: Accès complet
- **COMPTABLE**: Gestion clients et saisie
- **ASSISTANT**: Lecture et saisie limitée
- **CLIENT**: Accès à ses propres données

Pour le développement, l'authentification est contournée. Pour la production:
1. Implémenter le service complet dans `backend/src/services/auth.service.ts`
2. Activer les guards dans `frontend/src/App.tsx`

## 📊 Base de données

### Schéma Prisma
Le schéma complet est dans `backend/prisma/schema.prisma`:

**Tables principales**:
- `utilisateurs`: Utilisateurs du système
- `cabinets`: Cabinets comptables
- `clients`: Dossiers clients avec identifiants fiscaux
- `ecritures_comptables`: Écritures comptables
- `factures`: Factures achats/ventes
- `declarations`: Déclarations fiscales
- `documents`: Pièces justificatives
- `plan_comptable_personnalise`: Comptes personnalisés

### Commandes Prisma
```bash
# Appliquer les migrations
npx prisma migrate dev --name init

# Générer le client Prisma
npx prisma generate

# Ouvrir Prisma Studio (visualiseur DB)
npx prisma studio

# Seeder la base (données initiales)
npx prisma db seed
```

## 🔧 Prochaines étapes pour production

### 1. Backend à compléter
- [ ] Implémenter tous les contrôleurs (placeholders marqués "TODO")
- [ ] Ajouter validation Zod sur toutes les routes
- [ ] Implémenter l'upload de fichiers (multer)
- [ ] Génération PDF (pdfkit) pour états financiers
- [ ] Export Excel (xlsx)
- [ ] OCR pour import factures PDF (tesseract.js ou API externe)
- [ ] Tests unitaires Jest pour services fiscaux

### 2. Frontend à compléter
- [ ] Connecter tous les formulaires à l'API backend
- [ ] Implémenter l'upload PDF avec aperçu
- [ ] Ajouter la pagination sur les tableaux
- [ ] Implémenter le lettrage automatique
- [ ] Rapprochement bancaire
- [ ] Génération réelle des PDF

### 3. Sécurité
- [ ] Rate limiting sur les routes sensibles
- [ ] Validation et sanitization des entrées
- [ ] HTTPS obligatoire
- [ ] Stockage sécurisé des tokens
- [ ] Audit logs

### 4. Déploiement
- [ ] Docker Compose pour PostgreSQL + Backend
- [ ] CI/CD pipeline (GitHub Actions)
- [ ] Frontend: Vercel/Netlify
- [ ] Backend: Railway/Heroku/DigitalOcean
- [ ] Base de données: Supabase/Neon

## 📖 Références légales

- **Code Général de Normalisation Comptable (CGNC)**: Loi n° 9-88
- **TVA**: Code général des impôts, Articles 90-120
- **IS**: CGI Articles 121-160 (Loi de finances 2024)
- **IR**: CGI Articles 69-89 (Barème progressif)
- **CNSS**: Décret n° 2-02-865

## 🛠️ Stack technique complète

**Frontend**:
- React 18 + TypeScript
- Vite (bundler)
- Tailwind CSS v3
- Framer Motion (animations)
- React Router v6
- TanStack Query (data fetching)
- Zustand (state management)
- Recharts (visualisations)
- Zod (validation)
- Sonner (toasts)
- Lucide React (icônes)

**Backend**:
- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT (jsonwebtoken)
- bcrypt (hash passwords)
- Winston (logging)
- Helmet (security)
- Multer (file uploads)

## 📞 Support

Pour toute question ou problème:
1. Vérifier les logs backend dans `backend/logs/`
2. Console browser pour erreurs frontend
3. Prisma Studio pour inspecter la DB

---

**Développé avec ❤️ pour les comptables marocains**

Conforme au CGNC et à la fiscalité marocaine 2024
