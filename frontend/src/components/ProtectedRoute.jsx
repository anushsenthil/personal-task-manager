import React from 'react'
import { Navigate } from 'react-router-dom'

function ProtectedRoute({ children }) {
  let isAuth = false
  try {
    isAuth = !!localStorage.getItem('currentUser')
  } catch (e) {
    isAuth = false
  }

  if (!isAuth) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
