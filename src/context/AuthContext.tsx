import React, { createContext, useState, ReactNode, useEffect } from 'react'
import authService from '../services/authService'
import { UserProfile, LoginResponse } from '../types/api'

type AuthContextType = {
  user: UserProfile | null
  token: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('tf_token'))

  useEffect(() => {
    let mounted = true
    const fetchProfile = async () => {
      try {
        const profile = await authService.getProfile()
        if (mounted) setUser(profile)
      } catch (err) {
        // Invalid token or error retrieving profile
        if (mounted) {
          setUser(null)
          setToken(null)
          localStorage.removeItem('tf_token')
        }
      }
    }

    if (token) {
      fetchProfile()
    }

    return () => {
      mounted = false
    }
  }, [token])

  const login = async (email: string, password: string) => {
    const res: LoginResponse = await authService.login({ email, password })
    const tok = res.token
    const usr = res.user
    localStorage.setItem('tf_token', tok)
    setToken(tok)
    setUser(usr)
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('tf_token')
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
