import React, { useEffect, useState } from 'react'

function Profile() {
  const [userEmail, setUserEmail] = useState('Guest')
  const [memberSince, setMemberSince] = useState('Unknown')

  useEffect(() => {
    try {
      const email = localStorage.getItem('currentUser')
      setUserEmail(email || 'Guest')
      const usersRaw = localStorage.getItem('users')
      const users = usersRaw ? JSON.parse(usersRaw) : {}
      if (email && users[email]) {
        setMemberSince(localStorage.getItem('memberSince') || '2024-01-01')
      }
    } catch (e) {
      setUserEmail('Guest')
    }
  }, [])

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h1>Profile</h1>
        <p>Manage your account details and track your profile settings in one place.</p>

        <div className="profile-details">
          <div className="profile-detail">
            <strong>Email</strong>
            <span>{userEmail}</span>
          </div>
          <div className="profile-detail">
            <strong>Member since</strong>
            <span>{memberSince}</span>
          </div>
          <div className="profile-detail">
            <strong>Account type</strong>
            <span>Standard user</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
