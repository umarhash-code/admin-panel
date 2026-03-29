import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { deletePlace, getAllPlaces } from '../firebase/placesService'

const CATEGORIES = [
  { value: 'hajj_places',         label: 'Hajj Places' },
  { value: 'masjid_haram',        label: 'Masjid al-Haram' },
  { value: 'makkah_mountains',    label: 'Makkah Mountains' },
  { value: 'makkah_landmarks',    label: 'Makkah Landmarks' },
  { value: 'madinah_nabawi',      label: 'Masjid al-Nabawi' },
  { value: 'madinah_mosques',     label: 'Madinah Mosques' },
  { value: 'madinah_historical',  label: 'Madinah Historical' },
]

const CATEGORY_LABELS = Object.fromEntries(CATEGORIES.map((c) => [c.value, c.label]))

const CATEGORY_COLORS = {
  hajj_places:        'badge-gold',
  masjid_haram:       'badge-green',
  makkah_mountains:   'badge-purple',
  makkah_landmarks:   'badge-blue',
  madinah_nabawi:     'badge-green',
  madinah_mosques:    'badge-blue',
  madinah_historical: 'badge-gray',
}

function DeleteModal({ target, onCancel, onConfirm, isDeleting }) {
  if (!target) return null
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">🗑️</div>
        <h3>Delete Place</h3>
        <p>
          Are you sure you want to delete <strong>{target.name}</strong>?
          This action cannot be undone.
        </p>
        <div className="modal-actions">
          <button className="btn btn-outline" onClick={onCancel} disabled={isDeleting} type="button">
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={isDeleting} type="button">
            {isDeleting ? <><span className="loader-sm" /> Deleting…</> : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function PlacesPage() {
  const [places, setPlaces]               = useState([])
  const [isLoading, setIsLoading]         = useState(true)
  const [error, setError]                 = useState('')
  const [search, setSearch]               = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [deleteTarget, setDeleteTarget]   = useState(null)
  const [isDeleting, setIsDeleting]       = useState(false)
  const [toast, setToast]                 = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3200)
  }

  const loadData = async () => {
    setIsLoading(true)
    setError('')
    try {
      setPlaces(await getAllPlaces())
    } catch (err) {
      setError(err.message || 'Failed to load places')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => { loadData() }, [])

  const filtered = places.filter((p) => {
    const q = search.toLowerCase()
    const matchQ   = !q || p.name.toLowerCase().includes(q) || p.city.toLowerCase().includes(q)
    const matchCat = !categoryFilter || p.category === categoryFilter
    return matchQ && matchCat
  })

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setIsDeleting(true)
    try {
      await deletePlace(deleteTarget.id, deleteTarget.imageUrl)
      const name = deleteTarget.name
      setDeleteTarget(null)
      showToast(`✅ "${name}" deleted successfully.`)
      await loadData()
    } catch (err) {
      setError(err.message || 'Failed to delete')
      setDeleteTarget(null)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div>
      <DeleteModal
        target={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        isDeleting={isDeleting}
      />

      {toast ? <div className={`toast ${toast.type}`}>{toast.msg}</div> : null}

      <div className="page-header" style={{ marginBottom: 20 }}>
        <div>
          <h2 className="page-title">Places</h2>
          <p className="page-subtitle">Manage all Islamic heritage locations</p>
        </div>
        <Link className="btn btn-primary" to="/places/new">+ Add Place</Link>
      </div>

      {error ? <div className="alert error" style={{ marginBottom: 16 }}>⚠️ {error}</div> : null}

      <div className="card">
        <div className="section-head">
          <span className="section-title">
            All Places
            {!isLoading && <span className="section-count">({filtered.length}{search || categoryFilter ? ` / ${places.length}` : ''})</span>}
          </span>
          <div className="toolbar">
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                className="filter-select"
                placeholder="Search name or city…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ width: 210 }}
              />
            </div>
            <select
              className="filter-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="">All categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>
        </div>

        {isLoading ? <div className="loader" /> : filtered.length === 0 ? (
          <div className="empty-state">
            <span className="empty-state-icon">🔍</span>
            <h3>{search || categoryFilter ? 'No results' : 'No places yet'}</h3>
            <p>{search || categoryFilter ? 'Try a different search or filter.' : 'Add your first place using the button above.'}</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th style={{ width: 80 }}>Image</th>
                  <th>Place</th>
                  <th>Category</th>
                  <th>City</th>
                  <th>Flags</th>
                  <th style={{ width: 130 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id}>
                    <td>
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.name} className="thumb" />
                      ) : (
                        <div style={{ width: 72, height: 48, background: '#f1f5f9', borderRadius: 6, display: 'grid', placeItems: 'center', fontSize: 20, border: '1px solid #e2e8f0' }}>🕌</div>
                      )}
                    </td>
                    <td>
                      <div className="place-name">{item.name}</div>
                      {item.shortDescription ? (
                        <div className="place-meta" style={{ maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {item.shortDescription}
                        </div>
                      ) : null}
                    </td>
                    <td>
                      <span className={`badge category-badge ${CATEGORY_COLORS[item.category] || 'badge-gray'}`}>
                        {CATEGORY_LABELS[item.category] || item.category}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontSize: 13 }}>{item.city}</span>
                      {item.country ? <div className="muted">{item.country}</div> : null}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        {item.isFeatured ? <span className="badge badge-gold" style={{ fontSize: 11 }}>⭐ Featured</span> : null}
                        {item.isPopular  ? <span className="badge badge-blue" style={{ fontSize: 11 }}>🔥 Popular</span>  : null}
                        {item.status === 'inactive' ? <span className="badge badge-red" style={{ fontSize: 11 }}>Inactive</span> : null}
                      </div>
                    </td>
                    <td>
                      <div className="actions-row">
                        <Link className="btn btn-outline btn-sm" to={`/places/${item.id}/edit`}>Edit</Link>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => setDeleteTarget(item)}
                          type="button"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
