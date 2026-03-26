import { useState, useEffect, createContext, useContext } from 'react'
import { login as apiLogin, logout as apiLogout } from '../services/api'

interface AuthContextType {
  isAuthenticated: boolean
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // Check if token exists in localStorage
    return !!localStorage.getItem('token')
  })

  useEffect(() => {
    // If token exists, axios will send it automatically through Authorization header
    const token = localStorage.getItem('token')
    if (token) {
      // axios defaults will include it
    }
  }, [])

  const login = async (username: string, password: string) => {
    try {
      const response = await apiLogin({ username, password })
      const { access_token } = response.data
      localStorage.setItem('token', access_token)
      setIsAuthenticated(true)
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Invalid username or password' }
    }
  }

  const logout = async () => {
    try {
      await apiLogout()
    } catch (error) {
      // Ignore errors on logout
    } finally {
      localStorage.removeItem('token')
      setIsAuthenticated(false)
    }
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
