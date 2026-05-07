# ComptaMaroc Pro - Plateforme Comptable Marocaine

Automatisation de la saisie comptable, calculs fiscaux et gestion des dossiers clients pour les comptables marocains.

## Stack Technique

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS + shadcn/ui
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: JWT avec système de rôles

## Modules Fonctionnels

1. Gestion des Dossiers Clients
2. Saisie Comptable Automatisée (CGNC)
3. Calculs Fiscaux (TVA, IS, IR, CNSS)
4. États Financiers (Bilan, CPC, ESG)
5. Gestion des Déclarations
6. Facturation & Achats

## Installation

```bash
# Installer toutes les dépendances
npm run install:all

# Lancer en développement
npm run dev

# Build pour production
npm run build
```

## Configuration Base de Données

```bash
cd backend
cp .env.example .env
# Configurer DATABASE_URL dans .env
npx prisma migrate dev
npx prisma db seed
```

## Conformité Fiscale

- Code Général de Normalisation Comptable (CGNC)
- TVA: 20%, 14%, 10%, 7%
- IS: 10%, 20%, 31% (taux progressifs)
- IR: Barème progressif
- CNSS & AMO: Cotisations salariales/patronales
