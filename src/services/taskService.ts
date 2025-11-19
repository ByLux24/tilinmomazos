import api from './api'
import { TaskListResponse, TaskCreate, TaskResponse, TaskUpdate } from '../types/api'

export const taskService = {
  list: async (params?: Record<string, any>) => {
    const res = await api.get('/tasks', { params })
    return res.data as TaskListResponse
  },

  create: async (data: TaskCreate) => {
    const res = await api.post('/tasks', data)
    return res.data as TaskResponse
  },

  get: async (id: number) => {
    const res = await api.get(`/tasks/${id}`)
    return res.data as TaskResponse
  },

  update: async (id: number, data: TaskUpdate) => {
    const res = await api.put(`/tasks/${id}`, data)
    return res.data as TaskResponse
  },

  remove: async (id: number) => {
    const res = await api.delete(`/tasks/${id}`)
    return res.status === 204
  },

  updateStatus: async (id: number, status: string) => {
    const res = await api.patch(`/tasks/${id}/status`, { status })
    return res.data as TaskResponse
  }
}

export default taskService
