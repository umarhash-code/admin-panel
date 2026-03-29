import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import PlaceForm from '../components/PlaceForm'
import { getPlaceById, updatePlace } from '../firebase/placesService'

export default function EditPlacePage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [initialValues, setInitialValues] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const run = async () => {
      try {
        const data = await getPlaceById(id)
        setInitialValues({
          name: data.name || '',
          city: data.city || '',
          country: data.country || 'Saudi Arabia',
          category: data.category || 'masjid_haram',
          description: data.description || '',
          shortDescription: data.shortDescription || '',
          imageUrl: data.imageUrl || '',
          latitude: data.latitude ?? '',
          longitude: data.longitude ?? '',
          isFeatured: Boolean(data.isFeatured),
          isPopular: Boolean(data.isPopular),
          status: data.status || 'active',
        })
      } catch (err) {
        setError(err.message || 'Failed to load place')
      } finally {
        setIsLoading(false)
      }
    }

    run()
  }, [id])

  const handleSubmit = async (form, imageFile) => {
    setIsSaving(true)
    setError('')

    try {
      await updatePlace(id, form, imageFile)
      navigate('/places')
    } catch (err) {
      const errorMsg = err.message || 'Failed to update place'
      setError(errorMsg)
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return <div className="loader" />
  }

  return (
    <div>
      <div className="page-header" style={{ marginBottom: 20 }}>
        <div>
          <h2 className="page-title">Edit Place</h2>
          <p className="page-subtitle">Update information for this location</p>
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

      {initialValues ? (
        <PlaceForm
          initialValues={initialValues}
          submitLabel="Save Changes"
          onSubmit={handleSubmit}
          isSaving={isSaving}
        />
      ) : null}
    </div>
  )
}
