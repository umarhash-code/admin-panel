import { useAuth } from '../context/AuthContext'

export default function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="header">
      <div className="header-left">
        <h1>Islamic Heritage Explorer</h1>
        <div className="header-breadcrumb">Admin Dashboard · Content Management</div>
      </div>

      <div className="header-right">
        <div className="admin-badge">
          <div className="admin-avatar">
            {(user?.email?.[0] || 'A').toUpperCase()}
          </div>
          <span className="admin-email">{user?.email}</span>
        </div>
        <button className="btn btn-outline btn-sm" onClick={logout} type="button">
          Sign out
        </button>
      </div>
    </header>
  )
}
