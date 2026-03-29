import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { user, login, setupError, adminEmailsConfigured } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      await login(email, password)
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="center-screen">
      <div className="login-wrapper">
        <form className="card login-card" onSubmit={submit}>
          <div className="login-logo">
            <span className="icon">🕌</span>
            <h2>Islamic Heritage Explorer</h2>
            <p>Admin Dashboard · Sign in to manage places</p>
          </div>

          <div className="divider" />

          {setupError ? (
            <div className="alert error">⚠️ {setupError}</div>
          ) : null}

          <label>
            Email address
            <input
              type="email"
              placeholder="admin@yourdomain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>

          {error ? <div className="alert error">⚠️ {error}</div> : null}

          <button className="btn btn-primary" disabled={isLoading || !!setupError} type="submit" style={{ padding: '11px', fontSize: '14px' }}>
            {isLoading ? <><span className="loader-sm" /> Signing in…</> : 'Sign in →'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '14px', fontSize: '12px', color: 'rgba(255,255,255,.5)' }}>
          Islamic Heritage Explorer · Admin Panel
        </p>
      </div>
    </div>
  )
}
