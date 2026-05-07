import { Router } from 'express'
import { authenticate } from '../middleware/auth.middleware'
import { FiscalService } from '../services/fiscal.service'

const router = Router()
router.use(authenticate)

const fiscalService = new FiscalService()

// TVA Calculation
router.post('/tva/calculate', (req, res) => {
  try {
    const result = fiscalService.calculateTVA(req.body)
    res.json(result)
  } catch (error: any) {
    res.status(400).json({ message: error.message })
  }
})

// IS Calculation
router.post('/is/calculate', (req, res) => {
  try {
    const result = fiscalService.calculateIS(req.body)
    res.json(result)
  } catch (error: any) {
    res.status(400).json({ message: error.message })
  }
})

// IR Calculation
router.post('/ir/calculate', (req, res) => {
  try {
    const result = fiscalService.calculateIR(req.body)
    res.json(result)
  } catch (error: any) {
    res.status(400).json({ message: error.message })
  }
})

// CNSS Calculation
router.post('/cnss/calculate', (req, res) => {
  try {
    const result = fiscalService.calculateCNSS(req.body)
    res.json(result)
  } catch (error: any) {
    res.status(400).json({ message: error.message })
  }
})

// Declarations
router.get('/declarations', (req, res) => {
  res.json({ message: 'Liste déclarations - à implémenter' })
})

router.post('/declarations', (req, res) => {
  res.json({ message: 'Création déclaration - à implémenter' })
})

export const fiscalRoutes = router
