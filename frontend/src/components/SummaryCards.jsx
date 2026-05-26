import React from 'react'

function SummaryCards({ totalTasks, pendingTasks, completedTasks, overdueTasks }) {
  const cards = [
    {
      title: 'Total Tasks',
      count: totalTasks,
      icon: '📋',
      color: '#3498db'
    },
    {
      title: 'Pending',
      count: pendingTasks,
      icon: '⏳',
      color: '#f39c12'
    },
    {
      title: 'Completed',
      count: completedTasks,
      icon: '✅',
      color: '#2ecc71'
    },
    {
      title: 'Overdue',
      count: overdueTasks,
      icon: '⚠️',
      color: '#e74c3c'
    }
  ]

  return (
    <div className="summary-cards">
      {cards.map((card, index) => (
        <div 
          key={index} 
          className="card"
          style={{ borderLeftColor: card.color }}
        >
          <div className="card-icon">{card.icon}</div>
          <div className="card-content">
            <p className="card-title">{card.title}</p>
            <p className="card-count">{card.count}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default SummaryCards
