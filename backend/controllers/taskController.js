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

export const getAiSuggestion = async (req, res) => {
  try {
    const apiKey = process.env.GOOGLE_API_KEY
    if (!apiKey) {
      return res.status(500).json({ error: 'Missing Google API key' })
    }

    const tasks = Task.getAllTasks()
    const taskList = tasks.map(task => `- ${task.title} [${task.status}] due ${task.dueDate}`).join('\n')
    const prompt = `You are a productivity assistant. Given the user's current task list and statuses, provide one concise smart suggestion for the next best action or improvement. Do not include any markup or numbering.\n\nTask list:\n${taskList}`

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta2/models/gemini-mini:generate?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          prompt: {
            text: prompt
          },
          temperature: 0.7,
          maxOutputTokens: 250
        })
      }
    )

    const data = await response.json()
    if (!response.ok) {
      return res.status(response.status).json({ error: 'AI request failed', details: data })
    }

    const suggestion = data?.candidates?.[0]?.content || data?.output?.[0]?.content || 'No suggestion available.'
    res.json({ suggestion: suggestion.trim() })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to fetch AI suggestion' })
  }
}
