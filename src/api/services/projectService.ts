import type { Project } from '../../types/Project'
import { request } from '../request'

export interface UpdateProjectPayload {
  projectId: string
  name?: string
  description?: string
}

export class projectService {
  static async getProjects() {
    return request<Project[]>('/projects')
  }
  static async updateProject(payload: UpdateProjectPayload) {
    return request<Project>('/projects', { method: 'PATCH', body: payload })
  }
}
