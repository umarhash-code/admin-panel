import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-logo">
          <div className="brand-icon">🕌</div>
          <div>
            <div className="brand-name">Islamic Heritage Explorer</div>
            <div className="brand-sub">Admin Panel</div>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <span className="nav-section-label">Main</span>
        <NavLink to="/dashboard" className="nav-link">
          <span className="nav-link-icon">📊</span> Dashboard
        </NavLink>

        <span className="nav-section-label">Places</span>
        <NavLink to="/places" end className="nav-link">
          <span className="nav-link-icon">📍</span> All Places
        </NavLink>
        <NavLink to="/places/new" className="nav-link">
          <span className="nav-link-icon">➕</span> Add Place
        </NavLink>
      </nav>
    </aside>
  )
}
