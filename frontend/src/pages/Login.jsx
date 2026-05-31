import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../styles/Auth.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Please provide email and password')
      return
    }

    try {
      const raw = localStorage.getItem('users')
      const users = raw ? JSON.parse(raw) : {}
      if (users[email] && users[email] === password) {
        localStorage.setItem('currentUser', email)
        navigate('/dashboard')
      } else {
        setError('Invalid email or password')
      }
    } catch (err) {
      setError('An error occurred')
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Sign In</h2>
        {error && <div className="auth-error">{error}</div>}
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="btn-primary">Sign In</button>

        <div className="auth-foot">
          Don't have an account? <Link to="/register">Create one</Link>
        </div>
      </form>
    </div>
  )
}

export default Login
