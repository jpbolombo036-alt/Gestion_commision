import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import api from '../api/axios'
import { login as loginApi } from '../api/prescriptionApi'

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'DOCTOR';
  active: boolean;
  createdAt: string;
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)
  const [isChecking, setIsChecking] = useState<boolean>(true)

  useEffect(() => {
    const checkSession = async () => {
      const token = localStorage.getItem('token')
      if (token) {
        try {
          const response = await api.get<User>('/api/auth/me')
          setUser(response.data)
          setIsAuthenticated(true)
        } catch (err) {
          console.error("Auth: Session validation failed, logging out...", err);
          localStorage.removeItem('token')
          setUser(null)
          setIsAuthenticated(false)
        }
      }
      setIsChecking(false)
    }
    checkSession()
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const data = await loginApi(email, password)
    
    if (!data?.token) {
      throw new Error("Authentification échouée : Aucun token reçu.");
    }

    localStorage.setItem('token', data.token)
    setUser(data.user)
    setIsAuthenticated(true)
  }, [])

  const refreshUser = useCallback(async () => {
    const response = await api.get<User>('/api/auth/me')
    setUser(response.data)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    setUser(null)
    setIsAuthenticated(false)
  }, [])

  if (isChecking && localStorage.getItem('token')) {
    return <div className="flex h-screen items-center justify-center bg-slate-950 text-white">Vérification de la session...</div>
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
