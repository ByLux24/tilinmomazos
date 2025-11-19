import api from './api'
import { ProjectListResponse, ProjectCreate, ProjectResponse, ProjectUpdate } from '../types/api'

export const projectService = {
  list: async (params?: { page?: number; limit?: number; search?: string }) => {
    const res = await api.get('/projects', { params })
    return res.data as ProjectListResponse
  },

  create: async (data: ProjectCreate) => {
    const res = await api.post('/projects', data)
    return res.data as ProjectResponse
  },

  get: async (id: number) => {
    const res = await api.get(`/projects/${id}`)
    return res.data as ProjectResponse
  },

  update: async (id: number, data: ProjectUpdate) => {
    const res = await api.put(`/projects/${id}`, data)
    return res.data as ProjectResponse
  },

  remove: async (id: number) => {
    const res = await api.delete(`/projects/${id}`)
    return res.status === 204
  }
}

export default projectService
