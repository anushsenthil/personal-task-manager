import React from 'react'

function TaskList({ tasks, onStatusChange, onDelete }) {
  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return '#f39c12'
      case 'completed': return '#2ecc71'
      case 'overdue': return '#e74c3c'
      default: return '#95a5a6'
    }
  }

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return '⏳'
      case 'completed': return '✅'
      case 'overdue': return '⚠️'
      default: return '•'
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div className="task-list">
      <h2>Recent Tasks</h2>
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks yet. Add one to get started! 🚀</p>
      ) : (
        <div className="tasks">
          {tasks.map(task => (
            <div key={task.id} className="task-item">
              <div className="task-info">
                <div 
                  className="task-status-indicator"
                  style={{ backgroundColor: getStatusColor(task.status) }}
                  title={task.status}
                >
                  {getStatusIcon(task.status)}
                </div>
                <div className="task-details">
                  <p className="task-title">{task.title}</p>
                  <p className="task-date">Due: {formatDate(task.dueDate)}</p>
                </div>
              </div>
              <div className="task-actions">
                <select 
                  value={task.status}
                  onChange={(e) => onStatusChange(task.id, e.target.value)}
                  className="task-status-select"
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="overdue">Overdue</option>
                </select>
                <button 
                  className="task-delete-btn"
                  onClick={() => onDelete(task.id)}
                  title="Delete task"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TaskList
