import type { FPGARequirementDraft, PersistedRequirementDraft } from '../types'

import { apiRequest } from './client'

export function createRequirementDraft(draft: FPGARequirementDraft): Promise<PersistedRequirementDraft> {
  return apiRequest<PersistedRequirementDraft>('/drafts', {
    method: 'POST',
    body: JSON.stringify({ draft }),
  })
}

export function getRequirementDraft(draftId: string): Promise<PersistedRequirementDraft> {
  return apiRequest<PersistedRequirementDraft>(`/drafts/${draftId}`, {
    method: 'GET',
  })
}

export function updateRequirementDraft(
  draftId: string,
  draft: FPGARequirementDraft,
): Promise<PersistedRequirementDraft> {
  return apiRequest<PersistedRequirementDraft>(`/drafts/${draftId}`, {
    method: 'PUT',
    body: JSON.stringify({ draft }),
  })
}
