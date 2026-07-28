import type { FPGARequirementDraft, IsoTimestampString } from './fpga-requirement'

export interface DraftPayloadRequest {
  draft: FPGARequirementDraft
}

export interface PersistedRequirementDraft {
  draftId: string
  draft: FPGARequirementDraft
  createdAt: IsoTimestampString
  updatedAt: IsoTimestampString
}

export interface RenderedRequirementDocument {
  draftId: string
  format: 'markdown' | string
  renderedAt: IsoTimestampString
  content: string
}

export interface ExportedRequirementDocumentFile {
  blob: Blob
  filename: string
  mediaType: string
}

export type RequirementDraftValidationSeverity = 'error' | 'warning'

export type RequirementDraftValidationStatus = 'valid' | 'warning' | 'invalid'

export interface RequirementDraftValidationIssue {
  severity: RequirementDraftValidationSeverity
  path: string
  message: string
}

export interface RequirementDraftValidationSummary {
  status: RequirementDraftValidationStatus
  errorCount: number
  warningCount: number
  issueCount: number
}

export interface RequirementDraftValidationResult {
  draftId: string
  validatedAt: IsoTimestampString
  isValid: boolean
  summary: RequirementDraftValidationSummary
  issues: RequirementDraftValidationIssue[]
}
