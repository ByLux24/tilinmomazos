import api from './api'
import { TeamMembersResponse, MemberTasksResponse } from '../types/api'

export const teamService = {
  listMembers: async () => {
    const res = await api.get('/team/members')
    return res.data as TeamMembersResponse
  },

  getMemberTasks: async (memberId: number) => {
    const res = await api.get(`/team/members/${memberId}/tasks`)
    return res.data as MemberTasksResponse
  }
}

export default teamService
