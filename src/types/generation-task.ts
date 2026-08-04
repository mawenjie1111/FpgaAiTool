import type { IsoTimestampString } from './fpga-requirement'

export type GenerationTaskKind = 'document' | 'code' | 'architecture' | 'requirement'

export type GenerationTaskStatus = 'queued' | 'running' | 'succeeded' | 'failed' | 'canceled'

export type GenerationTaskKindFilter = 'all' | GenerationTaskKind

export type GenerationTaskStatusFilter = 'all' | GenerationTaskStatus

export interface GenerationTaskArtifact {
  artifactId: string
  name: string
  mediaType: string
  sizeLabel?: string
  downloadUrl?: string
}

export interface GenerationTaskEvent {
  eventId: string
  occurredAt: IsoTimestampString
  message: string
  status?: GenerationTaskStatus
}

export interface GenerationTask {
  taskId: string
  title: string
  kind: GenerationTaskKind
  sourceFeature: string
  status: GenerationTaskStatus
  progress: number
  inputSummary: string
  createdAt: IsoTimestampString
  updatedAt: IsoTimestampString
  startedAt?: IsoTimestampString | null
  completedAt?: IsoTimestampString | null
  agentThreadId?: string | null
  errorMessage?: string | null
  artifacts: GenerationTaskArtifact[]
  events: GenerationTaskEvent[]
}

export interface GenerationTaskListFilters {
  kind: GenerationTaskKindFilter
  status: GenerationTaskStatusFilter
  searchText: string
}

export interface GenerationTaskCreateRequest {
  title: string
  kind: GenerationTaskKind
  sourceFeature: string
  inputSummary: string
  payload?: Record<string, unknown>
}

export interface GenerationTaskCancelRequest {
  reason?: string
}
