import React from 'react'

function Settings({ theme, onToggleTheme }) {
  return (
    <div className="settings-page">
      <div className="settings-panel">
        <h1>Settings</h1>
        <p>Personalize your workspace, switch themes and control your app preferences.</p>

        <div className="settings-section">
          <div className="setting-item">
            <div>
              <span>Theme</span>
              <div className="setting-description">Switch between light and dark mode.</div>
            </div>
            <button className="theme-toggle" onClick={onToggleTheme}>
              {theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            </button>
          </div>

          <div className="setting-item">
            <div>
              <span>Security</span>
              <div className="setting-description">Your account is secured locally in your browser.</div>
            </div>
            <div className="theme-toggle" style={{ padding: '10px 18px', cursor: 'default' }}>
              {theme === 'light' ? 'Light mode active' : 'Dark mode active'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
