import { Router } from 'express'
import { addEvent, deleteEvent, getEvents } from '../controllers/event.controller.js'

const router = Router()
router.get('/', getEvents)
router.post('/', addEvent)
router.delete('/:id', deleteEvent)

export default router
