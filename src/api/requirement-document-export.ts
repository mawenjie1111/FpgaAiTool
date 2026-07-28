import type { ExportedRequirementDocumentFile } from '../types'

import { apiDownloadRequest } from './client'

const FALLBACK_FILE_EXTENSION = 'md'

export async function exportRequirementSpecDocument(draftId: string): Promise<ExportedRequirementDocumentFile> {
  const response = await apiDownloadRequest(`/drafts/${draftId}/export-spec`, {
    method: 'GET',
  })
  const blob = await response.blob()
  const filename = parseAttachmentFilename(response.headers.get('Content-Disposition')) ?? buildFallbackFilename(draftId)

  return {
    blob,
    filename,
    mediaType: response.headers.get('Content-Type') ?? blob.type ?? 'text/markdown',
  }
}

function buildFallbackFilename(draftId: string): string {
  return `fpga-requirement-draft-${draftId}.${FALLBACK_FILE_EXTENSION}`
}

function parseAttachmentFilename(contentDisposition: string | null): string | null {
  if (!contentDisposition) {
    return null
  }

  const encodedFilenameMatch = contentDisposition.match(/filename\*\s*=\s*([^;]+)/i)
  if (encodedFilenameMatch) {
    const encodedValue = encodedFilenameMatch[1].trim().replace(/^UTF-8''/i, '').replace(/^"(.*)"$/, '$1')

    try {
      return decodeURIComponent(encodedValue)
    } catch {
      return encodedValue
    }
  }

  const filenameMatch = contentDisposition.match(/filename\s*=\s*([^;]+)/i)
  if (!filenameMatch) {
    return null
  }

  return filenameMatch[1].trim().replace(/^"(.*)"$/, '$1')
}
