import { Router } from 'express'
import { AuthService } from '../services/auth.service'
import { authenticate } from '../middleware/auth.middleware'

const router = Router()
const authService = new AuthService()

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const result = await authService.login(email, password)
    res.json(result)
  } catch (error: any) {
    res.status(401).json({ message: error.message })
  }
})

router.post('/register', async (req, res) => {
  try {
    const userData = req.body
    const user = await authService.register(userData)
    res.status(201).json(user)
  } catch (error: any) {
    res.status(400).json({ message: error.message })
  }
})

router.get('/me', authenticate, async (req, res) => {
  try {
    const user = await authService.getUserById((req as any).user!.id)
    res.json(user)
  } catch (error: any) {
    res.status(404).json({ message: error.message })
  }
})

export const authRoutes = router
