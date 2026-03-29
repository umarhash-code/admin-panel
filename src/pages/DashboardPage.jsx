import { useEffect, useState } from 'react'
import { getDashboardStats, getRecentPlaces } from '../firebase/placesService'

export default function DashboardPage() {
  const [stats, setStats] = useState({ totalPlaces: 0, totalCities: 0 })
  const [recentPlaces, setRecentPlaces] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const run = async () => {
      try {
        const [statsData, recentData] = await Promise.all([
          getDashboardStats(),
          getRecentPlaces(),
        ])
        setStats(statsData)
        setRecentPlaces(recentData)
      } catch (err) {
        setError(err.message || 'Failed to load dashboard')
      } finally {
        setIsLoading(false)
      }
    }

    run()
  }, [])

  if (isLoading) {
    return <div className="loader" />
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Dashboard</h2>
          <p className="page-subtitle">Overview of your Islamic Heritage content</p>
        </div>
        <a className="btn btn-primary" href="/places/new">+ Add Place</a>
      </div>

      {error ? <div className="alert error" style={{ marginBottom: 16 }}>⚠️ {error}</div> : null}

      <div className="stats-grid" style={{ marginBottom: 20 }}>
        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Total Places</span>
            <div className="stat-icon green">🕌</div>
          </div>
          {isLoading ? <div className="loader" style={{ margin: '8px 0' }} /> : (
            <>
              <div className="stat-value">{stats.totalPlaces}</div>
              <div className="stat-meta">Across all categories</div>
            </>
          )}
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Cities</span>
            <div className="stat-icon gold">🏙️</div>
          </div>
          {isLoading ? <div className="loader" style={{ margin: '8px 0' }} /> : (
            <>
              <div className="stat-value">{stats.totalCities}</div>
              <div className="stat-meta">Unique cities covered</div>
            </>
          )}
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Categories</span>
            <div className="stat-icon blue">🗂️</div>
          </div>
          {isLoading ? <div className="loader" style={{ margin: '8px 0' }} /> : (
            <>
              <div className="stat-value">{stats.totalCategories}</div>
              <div className="stat-meta">Active category groups</div>
            </>
          )}
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Featured</span>
            <div className="stat-icon purple">⭐</div>
          </div>
          {isLoading ? <div className="loader" style={{ margin: '8px 0' }} /> : (
            <>
              <div className="stat-value">{stats.featuredCount}</div>
              <div className="stat-meta">Highlighted to users</div>
            </>
          )}
        </div>
      </div>

      <div className="card">
        <div className="section-head">
          <span className="section-title">
            Recently Added
            <span className="section-count">({recentPlaces.length})</span>
          </span>
          <a className="btn btn-outline btn-sm" href="/places">View all →</a>
        </div>

        {isLoading ? <div className="loader" /> : (
          <ul className="recent-list">
            {recentPlaces.length === 0 ? (
              <div className="empty-state">
                <span className="empty-state-icon">🕌</span>
                <h3>No places yet</h3>
                <p>Add your first Islamic heritage place to get started.</p>
                <a className="btn btn-primary" href="/places/new">+ Add Place</a>
              </div>
            ) : recentPlaces.map((item) => (
              <li key={item.id} className="recent-item">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.name} className="recent-thumb" />
                ) : (
                  <div className="recent-thumb-placeholder">🕌</div>
                )}
                <div className="recent-info">
                  <div className="recent-name">{item.name}</div>
                  <div className="recent-sub">{item.city}{item.country ? `, ${item.country}` : ''}</div>
                </div>
                <span className="badge badge-gray category-badge">{item.category}</span>
                {item.isFeatured ? <span className="badge badge-gold">⭐ Featured</span> : null}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
