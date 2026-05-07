import { Router } from 'express'
import { ClientController } from '../controllers/client.controller'
import { authenticate, authorize } from '../middleware/auth.middleware'

const router = Router()
const controller = new ClientController()

router.use(authenticate)

router.get('/', controller.getAll)
router.get('/:id', controller.getById)
router.post('/', authorize('ADMIN', 'COMPTABLE'), controller.create)
router.put('/:id', authorize('ADMIN', 'COMPTABLE'), controller.update)
router.delete('/:id', authorize('ADMIN'), controller.delete)
router.post('/import', authorize('ADMIN', 'COMPTABLE'), controller.importCSV)

export const clientRoutes = router
