import type { RequirementDraftValidationResult } from '../types'

import { apiRequest } from './client'

export function validateRequirementDraft(draftId: string): Promise<RequirementDraftValidationResult> {
  return apiRequest<RequirementDraftValidationResult>(`/drafts/${draftId}/validate`, {
    method: 'POST',
  })
}
