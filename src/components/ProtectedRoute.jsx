import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="center-screen">
        <div className="card login-card" style={{ textAlign: 'center' }}>
          <div className="loader" />
          <h2>Loading dashboard...</h2>
          <p>Please wait while admin access is checked.</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
