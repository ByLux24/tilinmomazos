export type ISODateString = string

export interface UserProfile {
  id: number
  email: string
  name: string
  created_at: ISODateString
}

export interface LoginResponse {
  token: string
  user: UserProfile
}

// Projects
export type ProjectStatus = 'ACTIVE' | 'COMPLETED' | 'ON_HOLD'

export interface ProjectResponse {
  id: number
  name: string
  description: string | null
  status: ProjectStatus
  owner_id: number
  created_at: ISODateString
  updated_at: ISODateString
}

export interface ProjectCreate {
  name: string
  description?: string | null
  status?: ProjectStatus
}

export interface ProjectUpdate {
  name?: string | null
  description?: string | null
  status?: ProjectStatus | null
}

export interface ProjectListResponse {
  projects: ProjectResponse[]
  total_pages: number
  current_page: number
}

// Tasks
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'COMPLETED'
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'

export interface TaskResponse {
  id: number
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  project_id: number
  assigned_to: number | null
  due_date: ISODateString | null
  created_at: ISODateString
  updated_at: ISODateString
}

export interface TaskCreate {
  title: string
  description?: string | null
  project_id: number
  priority?: TaskPriority
  due_date?: ISODateString | null
  assigned_to?: number | null
}

export interface TaskUpdate {
  title?: string | null
  description?: string | null
  status?: TaskStatus | null
  priority?: TaskPriority | null
  due_date?: ISODateString | null
  assigned_to?: number | null
}

export interface TaskListResponse {
  tasks: TaskResponse[]
  total_pages: number
  current_page: number
}

// Team
export interface TeamMember {
  id: number
  name: string
  email: string
}

export interface TeamMembersResponse {
  members: TeamMember[]
}

export interface MemberTasksResponse {
  tasks: TaskResponse[]
}
