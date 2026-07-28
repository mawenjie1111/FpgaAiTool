import type { RenderedRequirementDocument } from '../types'

import { apiRequest } from './client'

export function renderRequirementSpecDocument(draftId: string): Promise<RenderedRequirementDocument> {
  return apiRequest<RenderedRequirementDocument>(`/drafts/${draftId}/render-spec`, {
    method: 'POST',
  })
}
