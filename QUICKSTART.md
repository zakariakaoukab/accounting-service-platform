# 🚀 Guide de démarrage rapide - ComptaMaroc Pro
docker-compose up --build -d
docker-compose exec backend npx prisma migrate dev --name init (pour construire la base donnée)

## Installation en 5 étapes

### Étape 1: Installer les dépendances
```bash
npm run install:all
```

### Étape 2: Configurer PostgreSQL
Assurez-vous que PostgreSQL est installé et tourne sur votre machine.

Créer la base de données:
```bash
psql -U postgres
CREATE DATABASE comptamaroc;
\q
```

### Étape 3: Configurer le backend
```bash
cd backend
copy .env.example .env
```

Modifier `DATABASE_URL` dans `.env`:
```
DATABASE_URL="postgresql://postgres:VOTRE_MDP@localhost:5432/comptamaroc?schema=public"
```

### Étape 4: Initialiser la base de données
```bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
```

### Étape 5: Lancer l'application
```bash
# Depuis la racine du projet
npm run dev
```

Cela lancera:
- Frontend sur http://localhost:3000
- Backend sur http://localhost:4000

## 🎯 Accéder à l'application

1. Ouvrir http://localhost:3000 dans votre navigateur
2. Le mode développement contourne l'authentification
3. Vous avez accès à toutes les pages

## 📱 Navigation

### Pages disponibles dans la sidebar:
1. **Tableau de bord** - Vue d'ensemble avec KPIs
2. **Clients** - Liste et gestion des dossiers clients
3. **Saisie comptable** - Journal d'écritures interactif
4. **Calculs fiscaux** - Simulateurs TVA, IS, IR, CNSS
5. **États financiers** - Bilan, CPC, ESG conformes CGNC
6. **Déclarations** - Suivi des obligations fiscales
7. **Facturation** - Gestion factures achats/ventes
8. **Paramètres** - Configuration du cabinet



## 🎨 Fonctionnalités clés à tester

### 1. Dashboard
- Voir les KPIs animées
- Consulter les alertes et échéances

### 2. Saisie comptable
- Ajouter des lignes d'écriture
- Rechercher un compte (ex: taper "611" ou "achat")
- Observer le contrôle d'équilibre en temps réel

### 3. Calculs fiscaux
- Simuler un calcul TVA
- Tester le calcul IS avec réintégrations
- Vérifier le barème IR progressif
- Calculer les cotisations CNSS

### 4. Clients
- Rechercher un client
- Voir la fiche détaillée avec les onglets
- Consulter l'historique des exercices

## 🐛 Résolution de problèmes

### Erreur: "Database connection failed"
- Vérifier que PostgreSQL tourne
- Vérifier les credentials dans `.env`
- Tester: `psql -U postgres -d comptamaroc`

### Erreur: "Port already in use"
- Changer le port dans `backend/.env`: `PORT=4001`
- Ou dans `frontend/vite.config.ts`: `port: 3001`

### Frontend ne compile pas
```bash
cd frontend
rm -rf node_modules
npm install
```

### Backend crash au démarrage
```bash
cd backend
npx prisma generate
```

## 📊 Données de démonstration

Le frontend utilise des données mock (`frontend/src/data/mockData.ts`) pour le développement.

Pour voir les données réelles de la base:
```bash
cd backend
npx prisma studio
```

## 🔧 Commandes utiles

```bash
# Voir les logs backend
cd backend
npm run dev

# Voir les logs frontend  
cd frontend
npm run dev

# Base de données visuelle
cd backend
npx prisma studio

# Reset database (ATTENTION: efface tout)
cd backend
npx prisma migrate reset

# Build pour production
npm run build
```

## 📝 Prochaines étapes

1. **Tester toutes les pages**
2. **Simuler des calculs fiscaux**
3. **Créer un client fictif**
4. **Saisir des écritures comptables**
5. **Générer des états financiers**

---

**Besoin d'aide?** Consulter `DOCUMENTATION.md` pour plus de détails.
