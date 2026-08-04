import type {
  GenerationTask,
  GenerationTaskCancelRequest,
  GenerationTaskCreateRequest,
  GenerationTaskListFilters,
} from '../types'

import { apiRequest } from './client'

function buildGenerationTaskQuery(filters?: Partial<GenerationTaskListFilters>): string {
  const params = new URLSearchParams()

  if (filters?.kind && filters.kind !== 'all') {
    params.set('kind', filters.kind)
  }

  if (filters?.status && filters.status !== 'all') {
    params.set('status', filters.status)
  }

  const searchText = filters?.searchText?.trim()

  if (searchText) {
    params.set('q', searchText)
  }

  const query = params.toString()
  return query ? `?${query}` : ''
}

export function listGenerationTasks(filters?: Partial<GenerationTaskListFilters>): Promise<GenerationTask[]> {
  return apiRequest<GenerationTask[]>(`/generation-tasks${buildGenerationTaskQuery(filters)}`, {
    method: 'GET',
  })
}

export function getGenerationTask(taskId: string): Promise<GenerationTask> {
  return apiRequest<GenerationTask>(`/generation-tasks/${encodeURIComponent(taskId)}`, {
    method: 'GET',
  })
}

export function createGenerationTask(payload: GenerationTaskCreateRequest): Promise<GenerationTask> {
  return apiRequest<GenerationTask>('/generation-tasks', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function cancelGenerationTask(
  taskId: string,
  payload: GenerationTaskCancelRequest = {},
): Promise<GenerationTask> {
  return apiRequest<GenerationTask>(`/generation-tasks/${encodeURIComponent(taskId)}/cancel`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function buildGenerationTaskEventsPath(taskId: string): string {
  return `/generation-tasks/${encodeURIComponent(taskId)}/events`
}
