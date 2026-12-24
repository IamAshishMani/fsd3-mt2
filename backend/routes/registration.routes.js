import { Router } from 'express'
import { getRegistrations, registerStudent } from '../controllers/registration.controller.js'

const router = Router()
router.get('/', getRegistrations)
router.post('/', registerStudent)

export default router
