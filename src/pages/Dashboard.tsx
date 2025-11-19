import React from 'react'
import { useAuth } from '../hooks/useAuth'

const Dashboard = () => {
  const { user, logout } = useAuth()

  return (
    <div className="p-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl">Dashboard</h1>
        <div>
          <span className="mr-4">{user?.name}</span>
          <button onClick={logout} className="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
        </div>
      </div>

      <section className="mt-6">
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded shadow">Total tareas: --</div>
          <div className="bg-white p-4 rounded shadow">Completadas: --</div>
          <div className="bg-white p-4 rounded shadow">Pendientes: --</div>
          <div className="bg-white p-4 rounded shadow">Vencidas: --</div>
        </div>
      </section>
    </div>
  )
}

export default Dashboard
