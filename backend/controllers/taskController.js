import * as Task from '../models/Task.js'

export const getTasks = (req, res) => {
  try {
    const tasks = Task.getAllTasks()
    res.json(tasks)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tasks' })
  }
}

export const getTask = (req, res) => {
  try {
    const task = Task.getTaskById(parseInt(req.params.id))
    if (!task) {
      return res.status(404).json({ error: 'Task not found' })
    }
    res.json(task)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch task' })
  }
}

export const createTask = (req, res) => {
  try {
    const { title, status, dueDate, description } = req.body
    
    if (!title || title.trim() === '') {
      return res.status(400).json({ error: 'Title is required' })
    }

    const newTask = Task.createTask({
      title,
      status,
      dueDate,
      description
    })
    
    res.status(201).json(newTask)
  } catch (error) {
    res.status(500).json({ error: 'Failed to create task' })
  }
}

export const updateTask = (req, res) => {
  try {
    const { title, status, dueDate, description } = req.body
    const id = parseInt(req.params.id)

    const task = Task.getTaskById(id)
    if (!task) {
      return res.status(404).json({ error: 'Task not found' })
    }

    const updates = {}
    if (title !== undefined) updates.title = title
    if (status !== undefined) updates.status = status
    if (dueDate !== undefined) updates.dueDate = dueDate
    if (description !== undefined) updates.description = description

    const updatedTask = Task.updateTask(id, updates)
    res.json(updatedTask)
  } catch (error) {
    res.status(500).json({ error: 'Failed to update task' })
  }
}

export const deleteTask = (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const task = Task.getTaskById(id)
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' })
    }

    const deletedTask = Task.deleteTask(id)
    res.json({ message: 'Task deleted successfully', task: deletedTask })
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete task' })
  }
}

export const getStats = (req, res) => {
  try {
    const stats = Task.getTaskStats()
    res.json(stats)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' })
  }
}
