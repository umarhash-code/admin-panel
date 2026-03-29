import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PlaceForm from '../components/PlaceForm'
import { addPlace } from '../firebase/placesService'

export default function AddPlacePage() {
  const navigate = useNavigate()
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (form, imageFile) => {
    setIsSaving(true)
    setError('')

    try {
      await addPlace(form, imageFile)
      navigate('/places')
    } catch (err) {
      const errorMsg = err.message || 'Failed to add place'
      setError(errorMsg)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div>
      <div className="page-header" style={{ marginBottom: 20 }}>
        <div>
          <h2 className="page-title">Add Place</h2>
          <p className="page-subtitle">Create a new Islamic heritage location</p>
        </div>
        <button className="btn btn-outline" onClick={() => navigate('/places')} type="button">
          ← Back to Places
        </button>
      </div>

      {error ? (
        <div className="alert error" style={{ marginBottom: 16, padding: '12px 16px' }}>
          <div style={{ fontWeight: 'bold', marginBottom: 4 }}>⚠️ Error</div>
          <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', fontSize: '0.9em' }}>
            {error}
          </div>
        </div>
      ) : null}
      <PlaceForm submitLabel="Create Place" onSubmit={handleSubmit} isSaving={isSaving} />
    </div>
  )
}
