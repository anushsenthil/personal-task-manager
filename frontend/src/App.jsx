import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import AllTasks from './pages/AllTasks'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import ProtectedRoute from './components/ProtectedRoute'
import './styles/App.css'

function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  )
}

function App() {
  const navigate = useNavigate()
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'light'
    } catch (e) {
      return 'light'
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch (e) {}
  }, [theme])

  const handleLogout = () => {
    try { localStorage.removeItem('currentUser') } catch (e) {}
    navigate('/login')
  }

  const handleThemeToggle = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
  }

  const isAuth = (() => {
    try { return !!localStorage.getItem('currentUser') } catch (e) { return false }
  })()

  return (
    <div className="app">
      <nav className="top-nav">
        <div className="nav-left">
          <Link to="/">Dashboard</Link>
          <Link to="/tasks">All Tasks</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/settings">Settings</Link>
        </div>

        <div className="nav-right">
          <button className="theme-toggle" onClick={handleThemeToggle}>
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
          <div className="auth-links">
            {!isAuth && <Link to="/login">Sign In</Link>}
            {!isAuth && <Link to="/register">Register</Link>}
            {isAuth && <button className="btn-logout" onClick={handleLogout}>Logout</button>}
          </div>
        </div>
      </nav>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/tasks" element={<ProtectedRoute><AllTasks /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings theme={theme} onToggleTheme={handleThemeToggle} /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </div>
  )
}

export default AppWrapper
