// In-memory database for demo purposes
let tasks = [
  { id: 1, title: 'Complete project proposal', status: 'pending', dueDate: '2026-05-28', description: 'Finish and submit the project proposal' },
  { id: 2, title: 'Review team feedback', status: 'completed', dueDate: '2026-05-25', description: 'Review and respond to team feedback' },
  { id: 3, title: 'Update documentation', status: 'pending', dueDate: '2026-05-27', description: 'Update API documentation' },
  { id: 4, title: 'Fix critical bug', status: 'overdue', dueDate: '2026-05-20', description: 'Fix the critical authentication bug' },
  { id: 5, title: 'Prepare presentation', status: 'pending', dueDate: '2026-05-30', description: 'Prepare slides for the client meeting' },
]

export const getAllTasks = () => {
  return tasks
}

export const getTaskById = (id) => {
  return tasks.find(task => task.id === id)
}

export const createTask = (taskData) => {
  const newTask = {
    id: Math.max(...tasks.map(t => t.id), 0) + 1,
    title: taskData.title,
    status: taskData.status || 'pending',
    dueDate: taskData.dueDate || new Date().toISOString().split('T')[0],
    description: taskData.description || ''
  }
  tasks.push(newTask)
  return newTask
}

export const updateTask = (id, updates) => {
  const index = tasks.findIndex(task => task.id === id)
  if (index === -1) return null
  
  tasks[index] = { ...tasks[index], ...updates }
  return tasks[index]
}

export const deleteTask = (id) => {
  const index = tasks.findIndex(task => task.id === id)
  if (index === -1) return null
  
  const deletedTask = tasks[index]
  tasks.splice(index, 1)
  return deletedTask
}

export const getTaskStats = () => {
  return {
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'pending').length,
    completed: tasks.filter(t => t.status === 'completed').length,
    overdue: tasks.filter(t => t.status === 'overdue').length
  }
}
