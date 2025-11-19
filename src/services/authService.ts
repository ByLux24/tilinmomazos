import api from './api'
import { LoginResponse, UserProfile } from '../types/api'

export const authService = {
  register: (data: { name: string; email: string; password: string }) =>
    api.post('/auth/register', data),

  login: async (data: { email: string; password: string }): Promise<LoginResponse> => {
    const res = await api.post('/auth/login', data)
    return res.data as LoginResponse
  },

  getProfile: async (): Promise<UserProfile> => {
    const res = await api.get('/auth/profile')
    return res.data as UserProfile
  }
}

export default authService
