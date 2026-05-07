import { Router } from 'express'
import { authenticate, authorize } from '../middleware/auth.middleware'

const router = Router()
router.use(authenticate)

// TODO: Implement FactureController
router.get('/', (req, res) => {
  res.json({ message: 'Endpoint factures - à implémenter' })
})

router.post('/', authorize('ADMIN', 'COMPTABLE', 'ASSISTANT'), (req, res) => {
  res.json({ message: 'Création facture - à implémenter' })
})

export const factureRoutes = router
