import { Router } from 'express'
import { authenticate } from '../middleware/auth.middleware'

const router = Router()
router.use(authenticate)

// TODO: Implement DashboardController
router.get('/kpis', (req, res) => {
  res.json({ message: 'KPIs dashboard - à implémenter' })
})

router.get('/clients-recent', (req, res) => {
  res.json({ message: 'Recent clients - à implémenter' })
})

router.get('/declarations-upcoming', (req, res) => {
  res.json({ message: 'Upcoming declarations - à implémenter' })
})

router.get('/alerts', (req, res) => {
  res.json({ message: 'Alerts - à implémenter' })
})

export const dashboardRoutes = router
