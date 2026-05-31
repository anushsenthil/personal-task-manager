import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/AllTasks.css'

function AllTasks() {
  const navigate = useNavigate()
  const [tasks, setTasks] = useState([
    { 
      id: 1, 
      title: 'Complete project proposal', 
      description: 'Finish and submit the project proposal',
      status: 'pending', 
      dueDate: '2026-05-28',
      priority: 'high',
      category: 'Work'
    },
    { 
      id: 2, 
      title: 'Review team feedback', 
      description: 'Review and respond to team feedback',
      status: 'completed', 
      dueDate: '2026-05-25',
      priority: 'medium',
      category: 'Work'
    },
    { 
      id: 3, 
      title: 'Update documentation', 
      description: 'Update API documentation',
      status: 'pending', 
      dueDate: '2026-05-27',
      priority: 'medium',
      category: 'Work'
    },
    { 
      id: 4, 
      title: 'Fix critical bug', 
      description: 'Fix the critical authentication bug',
      status: 'completed', 
      dueDate: '2026-05-20',
      priority: 'high',
      category: 'Development'
    },
    { 
      id: 5, 
      title: 'Prepare presentation', 
      description: 'Prepare slides for the client meeting',
      status: 'pending', 
      dueDate: '2026-05-30',
      priority: 'low',
      category: 'Work'
    },
    { 
      id: 6, 
      title: 'Buy groceries', 
      description: 'Purchase items for the week',
      status: 'pending', 
      dueDate: '2026-06-01',
      priority: 'low',
      category: 'Personal'
    },
    { 
      id: 7, 
      title: 'Schedule dentist appointment', 
      description: 'Call to book a dental checkup',
      status: 'pending', 
      dueDate: '2026-06-05',
      priority: 'medium',
      category: 'Health'
    },
  ])

  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [sortBy, setSortBy] = useState('dueDate')
  const [viewMode, setViewMode] = useState('cards') // 'cards' or 'table'

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return '#e74c3c'
      case 'medium': return '#f39c12'
      case 'low': return '#2ecc71'
      default: return '#95a5a6'
    }
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return '#3498db'
      case 'completed': return '#2ecc71'
      default: return '#95a5a6'
    }
  }

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return '⏳'
      case 'completed': return '✅'
      default: return '•'
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const handleEditTask = (taskId) => {
    // Navigate to edit page or open edit modal
    console.log('Edit task:', taskId)
    alert('Edit task feature coming soon!')
  }

  const handleDeleteTask = (taskId) => {
    if (confirm('Are you sure you want to delete this task?')) {
      setTasks(tasks.filter(t => t.id !== taskId))
    }
  }

  const handleMarkComplete = (taskId) => {
    setTasks(tasks.map(t => 
      t.id === taskId ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' } : t
    ))
  }

  const filteredAndSortedTasks = tasks
    .filter(task => {
      if (filterStatus !== 'all' && task.status !== filterStatus) return false
      if (filterPriority !== 'all' && task.priority !== filterPriority) return false
      if (filterCategory !== 'all' && task.category !== filterCategory) return false
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'dueDate') {
        return new Date(a.dueDate) - new Date(b.dueDate)
      } else if (sortBy === 'priority') {
        const priorityOrder = { high: 0, medium: 1, low: 2 }
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      } else if (sortBy === 'title') {
        return a.title.localeCompare(b.title)
      }
      return 0
    })

  const categories = [...new Set(tasks.map(t => t.category))]

  return (
    <div className="all-tasks-page">
      <div className="all-tasks-header">
        <h1>All Tasks</h1>
        <p>Manage all your tasks in one place</p>
      </div>

      <div className="all-tasks-controls">
        <div className="filters-section">
          <div className="filter-group">
            <label>Status:</label>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Priority:</label>
            <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
              <option value="all">All</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Category:</label>
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
              <option value="all">All</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Sort by:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
              <option value="title">Title</option>
            </select>
          </div>
        </div>

        <div className="view-mode-toggle">
          <button 
            className={`view-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => setViewMode('cards')}
            title="Card view"
          >
            ▦ Cards
          </button>
          <button 
            className={`view-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
            title="Table view"
          >
            ▥ Table
          </button>
        </div>
      </div>

      <div className="all-tasks-stats">
        <div className="stat-item">
          <span className="stat-label">Total:</span>
          <span className="stat-value">{filteredAndSortedTasks.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Pending:</span>
          <span className="stat-value">{filteredAndSortedTasks.filter(t => t.status === 'pending').length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Completed:</span>
          <span className="stat-value">{filteredAndSortedTasks.filter(t => t.status === 'completed').length}</span>
        </div>
      </div>

      {filteredAndSortedTasks.length === 0 ? (
        <div className="no-tasks-message">
          <p>No tasks match your filters. 🎉</p>
        </div>
      ) : viewMode === 'cards' ? (
        <div className="tasks-cards-container">
          {filteredAndSortedTasks.map(task => (
            <div key={task.id} className="task-card">
              <div className="task-card-header">
                <div className="task-card-title-section">
                  <h3 className="task-card-title">{task.title}</h3>
                  <span 
                    className="task-priority-badge"
                    style={{ backgroundColor: getPriorityColor(task.priority) }}
                  >
                    {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                  </span>
                </div>
                <span 
                  className="task-status-badge"
                  style={{ backgroundColor: getStatusColor(task.status) }}
                >
                  {getStatusIcon(task.status)} {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                </span>
              </div>

              <p className="task-card-description">{task.description}</p>

              <div className="task-card-meta">
                <span className="task-meta-item">
                  📅 {formatDate(task.dueDate)}
                </span>
                <span className="task-meta-item">
                  📁 {task.category}
                </span>
              </div>

              <div className="task-card-actions">
                <button 
                  className="task-action-btn edit-btn"
                  onClick={() => handleEditTask(task.id)}
                  title="Edit task"
                >
                  ✏️ Edit
                </button>
                <button 
                  className="task-action-btn complete-btn"
                  onClick={() => handleMarkComplete(task.id)}
                  title={task.status === 'completed' ? 'Mark as pending' : 'Mark as complete'}
                >
                  {task.status === 'completed' ? '↺ Reopen' : '✓ Complete'}
                </button>
                <button 
                  className="task-action-btn delete-btn"
                  onClick={() => handleDeleteTask(task.id)}
                  title="Delete task"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="tasks-table-container">
          <table className="tasks-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Due Date</th>
                <th>Priority</th>
                <th>Category</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedTasks.map(task => (
                <tr key={task.id}>
                  <td className="table-title">{task.title}</td>
                  <td className="table-description">{task.description}</td>
                  <td>{formatDate(task.dueDate)}</td>
                  <td>
                    <span 
                      className="priority-badge-table"
                      style={{ backgroundColor: getPriorityColor(task.priority) }}
                    >
                      {task.priority}
                    </span>
                  </td>
                  <td>{task.category}</td>
                  <td>
                    <span 
                      className="status-badge-table"
                      style={{ backgroundColor: getStatusColor(task.status) }}
                    >
                      {getStatusIcon(task.status)} {task.status}
                    </span>
                  </td>
                  <td className="table-actions">
                    <button 
                      className="action-btn-small edit-btn"
                      onClick={() => handleEditTask(task.id)}
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button 
                      className="action-btn-small complete-btn"
                      onClick={() => handleMarkComplete(task.id)}
                      title={task.status === 'completed' ? 'Reopen' : 'Complete'}
                    >
                      {task.status === 'completed' ? '↺' : '✓'}
                    </button>
                    <button 
                      className="action-btn-small delete-btn"
                      onClick={() => handleDeleteTask(task.id)}
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AllTasks
