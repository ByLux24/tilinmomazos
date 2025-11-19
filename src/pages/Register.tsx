import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import authService from '../services/authService'

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    // client-side validation
    if (!name.trim()) return setError('El nombre es requerido')
    if (!email.trim()) return setError('El email es requerido')
    if (password.length < 6) return setError('La contraseña debe tener al menos 6 caracteres')

    setLoading(true)
    try {
      await authService.register({ name, email, password })
      // after register, redirect to login
      navigate('/login')
    } catch (err: any) {
      const resp = err?.response?.data
      // API returns validation details in `detail` array
      if (resp?.detail && Array.isArray(resp.detail)) {
        const msgs = resp.detail.map((d: any) => d.msg || JSON.stringify(d)).join('; ')
        setError(msgs)
      } else if (resp?.message) {
        setError(resp.message)
      } else {
        setError('Error en registro')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl mb-4">Crear cuenta</h2>
        {error && <div className="text-red-600 mb-2">{error}</div>}
        <label className="block mb-2">
          <span className="text-sm">Nombre</span>
          <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full border rounded px-2 py-1" type="text" required />
        </label>
        <label className="block mb-2">
          <span className="text-sm">Email</span>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full border rounded px-2 py-1" type="email" required />
        </label>
        <label className="block mb-4">
          <span className="text-sm">Contraseña</span>
          <input value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full border rounded px-2 py-1" type="password" required />
        </label>
        <button disabled={loading} className={`w-full py-2 rounded text-white ${loading ? 'bg-gray-400' : 'bg-green-600'}`}>
          {loading ? 'Creando...' : 'Crear cuenta'}
        </button>
      </form>
    </div>
  )
}

export default Register
