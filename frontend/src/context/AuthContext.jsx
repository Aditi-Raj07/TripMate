import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getStoredUser, login as svcLogin, logout as svcLogout, signup as svcSignup, updateProfile as svcUpdateProfile } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser())

  useEffect(() => {
    setUser(getStoredUser())
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login: (creds) => {
        const res = svcLogin(creds)
        if (res.ok) setUser(res.user)
        return res
      },
      signup: (data) => {
        const res = svcSignup(data)
        if (res.ok) setUser(res.user)
        return res
      },
      logout: () => {
        svcLogout()
        setUser(null)
      },
      updateProfile: (updates) => {
        const updated = svcUpdateProfile(updates)
        if (updated) setUser(updated)
        return updated
      },
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
