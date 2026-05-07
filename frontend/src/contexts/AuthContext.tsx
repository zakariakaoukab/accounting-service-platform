import React, { createContext, useContext, useState, useCallback } from 'react'
import { Utilisateur } from '@/types'

interface AuthContextType {
  user: Utilisateur | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Utilisateur | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    try {
      // TODO: Replace with actual API call
      // Simulated login for development
      if (email && password) {
        const mockUser: Utilisateur = {
          id: '1',
          nom: 'Alami',
          prenom: 'Mohammed',
          email: 'm.alami@comptama.ma',
          role: 'comptable',
          dateCreation: new Date().toISOString(),
        }
        setUser(mockUser)
        return true
      }
      return false
    } catch (error) {
      console.error('Login error:', error)
      return false
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    // Clear tokens, etc.
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
