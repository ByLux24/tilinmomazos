import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import { useAuth } from './hooks/useAuth'

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  try {
    const { token } = useAuth()
    if (!token) return <Navigate to="/login" replace />
    return children
  } catch (e) {
    return <Navigate to="/login" replace />
  }
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/" element={<Navigate to="/dashboard" />} />
    </Routes>
  )
}

export default App
