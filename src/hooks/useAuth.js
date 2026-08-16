import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { apiRequest, setAuthToken, getStoredToken } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = getStoredToken()
    if (!token) {
      setUser(null)
      setLoading(false)
      return
    }

    setAuthToken(token)
    apiRequest('/api/auth/me')
      .then((data) => setUser(data.user))
      .catch(() => {
        setAuthToken(null)
        setUser(null)
      })
      .finally(() => setLoading(false))
  }, [])

  const value = useMemo(() => ({
    user,
    loading,
    login: async (email, password) => {
      const json = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: { email, password },
      })
      setAuthToken(json.token)
      setUser(json.user)
      return json
    },
    register: async (payload) => {
      const json = await apiRequest('/api/auth/register', {
        method: 'POST',
        body: payload,
      })
      setAuthToken(json.token)
      setUser(json.user)
      return json
    },
    logout: () => {
      setAuthToken(null)
      setUser(null)
    },
  }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return context
}
