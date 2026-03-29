import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth, firebaseConfigError } from '../firebase/firebaseConfig'
import { provisionAdminRole } from '../firebase/placesService'

const AuthContext = createContext(null)

const adminEmails = (import.meta.env.VITE_ADMIN_EMAILS || '')
  .split(',').map((e) => e.trim().toLowerCase()).filter(Boolean)

const hasAdminEmailsConfigured = adminEmails.length > 0

const isAllowedAdmin = (email) =>
  !hasAdminEmailsConfigured || adminEmails.includes((email || '').toLowerCase())

export function AuthProvider({ children }) {
  const [user, setUser]         = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!auth) { setUser(null); setIsLoading(false); return undefined }

    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (!firebaseUser) { setUser(null); setIsLoading(false); return }

        if (!isAllowedAdmin(firebaseUser.email)) {
          await signOut(auth); setUser(null); setIsLoading(false); return
        }

        // Auto-provision admin role in Firestore (allowed by isSelf rule)
        await provisionAdminRole(firebaseUser.uid, firebaseUser.email)

        setUser(firebaseUser)
      } catch {
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    })

    return unsub
  }, [])

  const login = async (email, password) => {
    if (!auth) throw new Error(firebaseConfigError || 'Firebase is not configured.')
    if (!isAllowedAdmin(email)) throw new Error('This email is not allowed for admin access.')
    const credential = await signInWithEmailAndPassword(auth, email, password)
    // Provision happens in onAuthStateChanged listener above
    return credential
  }

  const logout = () => (auth ? signOut(auth) : Promise.resolve())

  const value = useMemo(
    () => ({ user, isLoading, login, logout, setupError: firebaseConfigError, adminEmailsConfigured: hasAdminEmailsConfigured }),
    [user, isLoading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
