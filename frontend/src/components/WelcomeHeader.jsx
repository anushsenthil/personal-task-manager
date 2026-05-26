import React from 'react'

function WelcomeHeader({ userName }) {
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="welcome-header">
      <h1>{getGreeting()}, {userName}! 👋</h1>
      <p>Welcome back to your task manager. Let's make today productive!</p>
    </div>
  )
}

export default WelcomeHeader
