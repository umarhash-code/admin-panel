import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore'
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { db, storage } from './firebaseConfig'

const placesRef = collection(db, 'places')

const toReadableError = (error, fallbackMessage) => {
  const code = error?.code || ''
  if (code === 'permission-denied' || code === 'storage/unauthorized')
    return 'Permission denied. Make sure you are logged in as admin.'
  if (code === 'unauthenticated' || code === 'auth/unauthenticated')
    return 'Not authenticated. Please login again.'
  if (code === 'invalid-argument' || code === 'failed-precondition')
    return `Database error: ${error?.message || fallbackMessage}`
  return error?.message || fallbackMessage
}

const toText = (value) => {
  if (value == null) return ''
  if (typeof value === 'string') return value.trim()
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  if (typeof value === 'object') {
    for (const key of ['en', 'ur', 'ar']) {
      const l = value[key]
      if (typeof l === 'string' && l.trim()) return l.trim()
    }
    for (const l of Object.values(value)) {
      if (typeof l === 'string' && l.trim()) return l.trim()
    }
  }
  return ''
}

const mapFromDoc = (docData) => {
  const lat = docData.location?.lat ?? docData.latitude ?? null
  const lng = docData.location?.lng ?? docData.longitude ?? null
  return {
    ...docData,
    name:             toText(docData.name),
    city:             toText(docData.city),
    country:          toText(docData.country),
    category:         toText(docData.category),
    description:      toText(docData.description),
    shortDescription: toText(docData.shortDescription),
    imageUrl:         toText(
                        docData.imageUrl ||
                        (Array.isArray(docData.imageUrls) ? docData.imageUrls[0] : '') ||
                        ''
                      ),
    latitude:   lat,
    longitude:  lng,
    isFeatured: Boolean(docData.isFeatured),
    isPopular:  Boolean(docData.isPopular),
    status:     docData.status || 'active',
  }
}

const buildDoc = (input, imageUrl) => {
  const finalUrl = imageUrl || input.imageUrl || ''
  const lat = input.latitude !== '' && input.latitude != null ? Number(input.latitude) : null
  const lng = input.longitude !== '' && input.longitude != null ? Number(input.longitude) : null
  return {
    name:             input.name.trim(),
    city:             input.city.trim(),
    country:          input.country.trim(),
    category:         input.category,
    description:      input.description.trim(),
    shortDescription: (input.shortDescription || '').trim(),
    imageUrl:         finalUrl,
    imageUrls:        finalUrl ? [finalUrl] : [],
    latitude:         lat,
    longitude:        lng,
    location:         lat != null && lng != null ? { lat, lng } : null,
    isFeatured:       Boolean(input.isFeatured),
    isPopular:        Boolean(input.isPopular),
    status:           input.status || 'active',
  }
}

export async function uploadPlaceImage(file) {
  try {
    const fileRef = ref(storage, `places/${Date.now()}_${file.name}`)
    await uploadBytes(fileRef, file)
    return getDownloadURL(fileRef)
  } catch (error) {
    throw new Error(toReadableError(error, 'Failed to upload image'))
  }
}

export async function getAllPlaces() {
  const snapshot = await getDocs(placesRef)
  const items = snapshot.docs.map((d) => ({ id: d.id, ...mapFromDoc(d.data()) }))
  return items.sort((a, b) => a.name.localeCompare(b.name))
}

export async function getPlaceById(id) {
  const snapshot = await getDoc(doc(db, 'places', id))
  if (!snapshot.exists()) throw new Error('Place not found')
  return { id: snapshot.id, ...mapFromDoc(snapshot.data()) }
}

export async function addPlace(input, imageFile) {
  try {
    let uploadedUrl = ''
    if (imageFile) uploadedUrl = await uploadPlaceImage(imageFile)
    const data = buildDoc(input, uploadedUrl)
    await addDoc(placesRef, { ...data, createdAt: serverTimestamp() })
  } catch (error) {
    throw new Error(toReadableError(error, 'Failed to add place'))
  }
}

export async function updatePlace(id, input, imageFile) {
  try {
    let uploadedUrl = input.imageUrl ?? ''
    if (imageFile) uploadedUrl = await uploadPlaceImage(imageFile)
    const data = buildDoc(input, uploadedUrl)
    await updateDoc(doc(db, 'places', id), { ...data, updatedAt: serverTimestamp() })
  } catch (error) {
    throw new Error(toReadableError(error, 'Failed to update place'))
  }
}

export async function deletePlace(id, imageUrl) {
  try {
    await deleteDoc(doc(db, 'places', id))
    if (imageUrl && imageUrl.startsWith('https://firebasestorage')) {
      try { await deleteObject(ref(storage, imageUrl)) } catch { /* ignore */ }
    }
  } catch (error) {
    throw new Error(toReadableError(error, 'Failed to delete place'))
  }
}

export async function getDashboardStats() {
  const snapshot = await getDocs(placesRef)
  const places = snapshot.docs.map((d) => mapFromDoc(d.data()))
  const citySet = new Set(places.map((p) => p.city).filter(Boolean))
  const catSet  = new Set(places.map((p) => p.category).filter(Boolean))
  return {
    totalPlaces:     places.length,
    totalCities:     citySet.size,
    totalCategories: catSet.size,
    featuredCount:   places.filter((p) => p.isFeatured).length,
  }
}

export async function getRecentPlaces() {
  const snapshot = await getDocs(placesRef)
  return snapshot.docs
    .map((d) => ({ id: d.id, ...mapFromDoc(d.data()), _ts: d.data().createdAt?.toMillis?.() ?? 0 }))
    .sort((a, b) => b._ts - a._ts)
    .slice(0, 8)
}

export async function provisionAdminRole(uid, email) {
  if (!db || !uid) return
  try {
    const userRef = doc(db, 'users', uid)
    const snap = await getDoc(userRef)
    if (!snap.exists() || snap.data()?.role !== 'admin') {
      await setDoc(userRef, { role: 'admin', email }, { merge: true })
    }
  } catch (err) {
    console.error('Error provisioning admin role:', err)
  }
}
