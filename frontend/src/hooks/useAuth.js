import { useState, useEffect } from 'react'
import axios from '../lib/axios'

export function useAuth() {
  const [user, setUser] = useState(() => {
    try {
      const saved = sessionStorage.getItem('school_user')
      return saved ? JSON.parse(saved) : null
    } catch { return null }
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Validate the user session on mount
  useEffect(() => {
    const token = sessionStorage.getItem('school_token')
    if (token && !user) {
      axios.get('/api/me')
        .then(res => {
          setUser(res.data)
          sessionStorage.setItem('school_user', JSON.stringify(res.data))
        })
        .catch(() => {
          logout()
        })
    }
  }, [])

  const login = async (email, password) => {
    setLoading(true)
    setError('')
    try {
      // CSRF token generation (if needed by sanctum)
      await axios.get('/sanctum/csrf-cookie')
      
      const res = await axios.post('/api/login', { email, password })
      const { access_token, user: userData } = res.data
      
      sessionStorage.setItem('school_token', access_token)
      sessionStorage.setItem('school_user', JSON.stringify(userData))
      
      setUser(userData)
    } catch (err) {
      setError(err.response?.data?.message || 'Email ou mot de passe incorrect.')
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      await axios.post('/api/logout')
    } catch (e) {
      // ignore
    }
    sessionStorage.removeItem('school_user')
    sessionStorage.removeItem('school_token')
    setUser(null)
  }

  return { user, login, logout, error, loading }
}
