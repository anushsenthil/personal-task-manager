import React, { useState } from 'react'
import WelcomeHeader from '../components/WelcomeHeader'
import SummaryCards from '../components/SummaryCards'
import TaskList from '../components/TaskList'
import '../styles/Dashboard.css'

function Dashboard() {
  const [userName, setUserName] = useState(() => {
    // Pick up current user name from localStorage when available
    try {
      return localStorage.getItem('currentUser') || 'John Doe'
    } catch (e) {
      return 'John Doe'
    }
  })
  const [showAddTask, setShowAddTask] = useState(false)
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Complete project proposal', status: 'pending', dueDate: '2026-05-28' },
    { id: 2, title: 'Review team feedback', status: 'completed', dueDate: '2026-05-25' },
    { id: 3, title: 'Update documentation', status: 'pending', dueDate: '2026-05-27' },
    { id: 4, title: 'Fix critical bug', status: 'overdue', dueDate: '2026-05-20' },
    { id: 5, title: 'Prepare presentation', status: 'pending', dueDate: '2026-05-30' },
  ])
  const [suggestion, setSuggestion] = useState('')
  const [suggestionLoading, setSuggestionLoading] = useState(false)
  const [suggestionError, setSuggestionError] = useState('')

  const fetchSmartSuggestion = async () => {
    setSuggestionLoading(true)
    setSuggestionError('')
    try {
      const response = await fetch('/api/tasks/suggestions')
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Could not load suggestion')
      }
      setSuggestion(data.suggestion)
    } catch (err) {
      setSuggestionError(err.message || 'Request failed')
    } finally {
      setSuggestionLoading(false)
    }
  }

  const totalTasks = tasks.length
  const pendingTasks = tasks.filter(t => t.status === 'pending').length
  const completedTasks = tasks.filter(t => t.status === 'completed').length
  const overdueTasks = tasks.filter(t => t.status === 'overdue').length

  const handleAddTask = (newTask) => {
    const task = {
      id: Math.max(...tasks.map(t => t.id), 0) + 1,
      title: newTask,
      status: 'pending',
      dueDate: new Date().toISOString().split('T')[0]
    }
    setTasks([task, ...tasks])
    setShowAddTask(false)
  }

  const handleTaskStatusChange = (taskId, newStatus) => {
    setTasks(tasks.map(t => 
      t.id === taskId ? { ...t, status: newStatus } : t
    ))
  }

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(t => t.id !== taskId))
  }

  return (
    <div className="dashboard">
      <WelcomeHeader userName={userName} />
      
      <SummaryCards 
        totalTasks={totalTasks}
        pendingTasks={pendingTasks}
        completedTasks={completedTasks}
        overdueTasks={overdueTasks}
      />

      <div className="dashboard-actions">
        <button 
          className="btn-add-task"
          onClick={() => setShowAddTask(!showAddTask)}
        >
          {showAddTask ? 'Cancel' : '+ Add New Task'}
        </button>
        <button
          className="btn-suggestion"
          onClick={fetchSmartSuggestion}
          disabled={suggestionLoading}
        >
          {suggestionLoading ? 'Thinking...' : 'Get Smart Suggestion'}
        </button>
      </div>

      <div className="suggestion-panel">
        <h2>AI Smart Suggestion</h2>
        {suggestionError && <p className="suggestion-error">{suggestionError}</p>}
        {suggestion ? (
          <p className="suggestion-text">{suggestion}</p>
        ) : (
          <p className="suggestion-hint">Click the button above to generate a productivity suggestion from Google Mini.</p>
        )}
      </div>

      {showAddTask && (
        <div className="add-task-form">
          <input 
            type="text" 
            id="taskInput"
            placeholder="Enter task description..."
            onKeyPress={(e) => {
              if (e.key === 'Enter' && e.target.value.trim()) {
                handleAddTask(e.target.value)
                e.target.value = ''
              }
            }}
            autoFocus
          />
        </div>
      )}

      <TaskList 
        tasks={tasks}
        onStatusChange={handleTaskStatusChange}
        onDelete={handleDeleteTask}
      />
    </div>
  )
}

export default Dashboard
