import { Router } from 'express'
import { authenticate } from '../middleware/auth.middleware'

const router = Router()
router.use(authenticate)

// TODO: Implement ReportController
router.get('/bilan', (req, res) => {
  res.json({ message: 'Génération bilan - à implémenter' })
})

router.get('/cpc', (req, res) => {
  res.json({ message: 'Génération CPC - à implémenter' })
})

router.get('/esg', (req, res) => {
  res.json({ message: 'Génération ESG - à implémenter' })
})

router.get('/export/:type', (req, res) => {
  res.json({ message: 'Export PDF/Excel - à implémenter' })
})

export const reportRoutes = router
