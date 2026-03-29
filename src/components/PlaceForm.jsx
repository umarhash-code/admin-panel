import { useMemo, useState } from 'react'

const CATEGORIES = [
  { value: 'hajj_places',        label: 'Hajj Places' },
  { value: 'masjid_haram',       label: 'Masjid al-Haram' },
  { value: 'makkah_mountains',   label: 'Makkah Mountains' },
  { value: 'makkah_landmarks',   label: 'Makkah Landmarks' },
  { value: 'madinah_nabawi',     label: 'Masjid al-Nabawi' },
  { value: 'madinah_mosques',    label: 'Madinah Mosques' },
  { value: 'madinah_historical', label: 'Madinah Historical' },
]

const defaultState = {
  name:             '',
  city:             '',
  country:          'Saudi Arabia',
  category:         'masjid_haram',
  description:      '',
  shortDescription: '',
  imageUrl:         '',
  latitude:         '',
  longitude:        '',
  isFeatured:       false,
  isPopular:        false,
  status:           'active',
}

export default function PlaceForm({ initialValues, onSubmit, submitLabel, isSaving }) {
  const [form, setForm]       = useState({ ...defaultState, ...initialValues })
  const [imageFile, setImageFile] = useState(null)
  const [preview, setPreview] = useState(initialValues?.imageUrl || '')

  const isValid = useMemo(
    () => form.name.trim() && form.city.trim() && form.country.trim() && form.category && form.description.trim(),
    [form],
  )

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const handleImage = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImageFile(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleImageUrl = (e) => {
    set('imageUrl', e.target.value)
    if (!imageFile) setPreview(e.target.value)
  }

  const submit = async (e) => {
    e.preventDefault()
    await onSubmit(form, imageFile)
  }

  return (
    <form className="card place-form" onSubmit={submit}>

      {/* ── Basic Info ── */}
      <div>
        <div className="form-section-title">Basic Information</div>
        <div className="form-grid" style={{ marginTop: 12 }}>
          <label>
            Place name *
            <input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Masjid al-Haram" required />
          </label>
          <label>
            Category *
            <select value={form.category} onChange={(e) => set('category', e.target.value)} required>
              {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </label>
          <label>
            City *
            <input value={form.city} onChange={(e) => set('city', e.target.value)} placeholder="e.g. Makkah" required />
          </label>
          <label>
            Country *
            <input value={form.country} onChange={(e) => set('country', e.target.value)} placeholder="e.g. Saudi Arabia" required />
          </label>
        </div>
      </div>

      {/* ── Descriptions ── */}
      <div>
        <div className="form-section-title">Descriptions</div>
        <div style={{ display: 'grid', gap: 12, marginTop: 12 }}>
          <label>
            Short description
            <input
              value={form.shortDescription}
              onChange={(e) => set('shortDescription', e.target.value)}
              placeholder="One-line summary shown in place cards (max ~120 chars)"
            />
          </label>
          <label>
            Full description / history *
            <textarea
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              rows={6}
              placeholder="Detailed history, significance, and information about this place…"
              required
            />
          </label>
        </div>
      </div>

      {/* ── Location ── */}
      <div>
        <div className="form-section-title">Location Coordinates</div>
        <div className="form-grid" style={{ marginTop: 12 }}>
          <label>
            Latitude
            <input
              type="number"
              step="any"
              value={form.latitude}
              onChange={(e) => set('latitude', e.target.value)}
              placeholder="e.g. 21.4225"
            />
          </label>
          <label>
            Longitude
            <input
              type="number"
              step="any"
              value={form.longitude}
              onChange={(e) => set('longitude', e.target.value)}
              placeholder="e.g. 39.8262"
            />
          </label>
        </div>
      </div>

      {/* ── Image ── */}
      <div>
        <div className="form-section-title">Image</div>
        <div style={{ display: 'grid', gap: 12, marginTop: 12 }}>
          <label>
            Image URL
            <input
              type="url"
              value={form.imageUrl}
              onChange={handleImageUrl}
              placeholder="https://example.com/image.jpg"
            />
            <span className="image-url-hint">Paste a direct image URL, or upload a file below.</span>
          </label>
          <label>
            Upload image file
            <input type="file" accept="image/*" onChange={handleImage} />
          </label>
          {preview ? <img src={preview} alt="Preview" className="preview-image" onError={() => setPreview('')} /> : null}
        </div>
      </div>

      {/* ── Flags ── */}
      <div>
        <div className="form-section-title">Flags &amp; Status</div>
        <div style={{ marginTop: 12, display: 'grid', gap: 14 }}>
          <div className="form-toggle-row">
            <label className="toggle-label">
              <input type="checkbox" checked={form.isFeatured} onChange={(e) => set('isFeatured', e.target.checked)} />
              ⭐ Featured — shown prominently in the app
            </label>
            <label className="toggle-label">
              <input type="checkbox" checked={form.isPopular} onChange={(e) => set('isPopular', e.target.checked)} />
              🔥 Popular — marked as a popular destination
            </label>
          </div>
          <label style={{ maxWidth: 220 }}>
            Status
            <select value={form.status} onChange={(e) => set('status', e.target.value)}>
              <option value="active">Active (visible in app)</option>
              <option value="inactive">Inactive (hidden)</option>
              <option value="draft">Draft</option>
            </select>
          </label>
        </div>
      </div>

      {/* ── Submit ── */}
      <div className="actions-row">
        <button type="submit" className="btn btn-primary" disabled={!isValid || isSaving} style={{ padding: '10px 24px' }}>
          {isSaving ? <><span className="loader-sm" /> Saving…</> : submitLabel}
        </button>
      </div>
    </form>
  )
}
