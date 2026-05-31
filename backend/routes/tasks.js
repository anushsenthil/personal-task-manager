import express from 'express'
import * as taskController from '../controllers/taskController.js'

const router = express.Router()

// Task routes
router.get('/', taskController.getTasks)
router.get('/stats', taskController.getStats)
router.get('/suggestions', taskController.getAiSuggestion)
router.get('/:id', taskController.getTask)
router.post('/', taskController.createTask)
router.put('/:id', taskController.updateTask)
router.delete('/:id', taskController.deleteTask)

export default router
