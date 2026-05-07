import { Router } from 'express'
import { authenticate, authorize } from '../middleware/auth.middleware'

const router = Router()
router.use(authenticate)

// TODO: Implement EcritureController
router.get('/', (req, res) => {
  res.json({ message: 'Endpoint écritures - à implémenter' })
})

router.post('/', authorize('ADMIN', 'COMPTABLE'), (req, res) => {
  res.json({ message: 'Création écriture - à implémenter' })
})

export const ecritureRoutes = router
