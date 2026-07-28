import { exportRequirementSpecDocument } from '../api/requirement-document-export'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import { renderRequirementSpecDocument } from '../api/requirement-document-render'
import { validateRequirementDraft } from '../api/requirement-draft-validation'
import {
  createRequirementDraft,
  getRequirementDraft,
  updateRequirementDraft,
} from '../api/requirement-drafts'
import { fpgaRequirementFormDefinition } from '../config'
import type {
  ExportedRequirementDocumentFile,
  FPGARequirementDraft,
  PersistedRequirementDraft,
  RequirementDraftValidationResult,
  RenderedRequirementDocument,
} from '../types'
import {
  addArrayItemAtPath,
  createInitialRequirementDraft,
  getValueAtPath,
  normalizeRequirementDraft,
  removeArrayItemAtPath,
  setValueAtPath,
} from '../utils/requirement-draft'
import { triggerBrowserDownload } from '../utils/browser-download'

const SAVE_CREATE_ERROR = '\u521b\u5efa\u8349\u7a3f\u5931\u8d25\u3002'
const SAVE_UPDATE_ERROR = '\u4fdd\u5b58\u8349\u7a3f\u5931\u8d25\u3002'
const LOAD_ID_REQUIRED_ERROR = '\u8bf7\u8f93\u5165\u8349\u7a3f ID\u3002'
const LOAD_DRAFT_ERROR = '\u8bfb\u53d6\u8349\u7a3f\u5931\u8d25\u3002'
const RENDER_SAVE_REQUIRED_ERROR = '\u8bf7\u5148\u4fdd\u5b58\u8349\u7a3f\uff0c\u518d\u751f\u6210\u89c4\u8303\u6587\u6863\u3002'
const RENDER_DRAFT_ERROR = '\u89c4\u8303\u6587\u6863\u751f\u6210\u5931\u8d25\u3002'
const VALIDATE_SAVE_REQUIRED_ERROR = '\u8bf7\u5148\u4fdd\u5b58\u8349\u7a3f\uff0c\u518d\u6267\u884c\u8349\u7a3f\u6821\u9a8c\u3002'
const VALIDATE_DRAFT_ERROR = '\u8349\u7a3f\u6821\u9a8c\u5931\u8d25\u3002'
const EXPORT_SAVE_REQUIRED_ERROR = '\u8bf7\u5148\u4fdd\u5b58\u8349\u7a3f\uff0c\u518d\u5bfc\u51fa\u89c4\u8303\u6587\u6863\u3002'
const EXPORT_DIRTY_DRAFT_ERROR =
  '\u5f53\u524d\u8349\u7a3f\u5b58\u5728\u672a\u4fdd\u5b58\u4fee\u6539\uff0c\u8bf7\u5148\u4fdd\u5b58\u6700\u65b0\u5185\u5bb9\u540e\u518d\u5bfc\u51fa\u3002'
const EXPORT_DRAFT_ERROR = '\u89c4\u8303\u6587\u6863\u5bfc\u51fa\u5931\u8d25\u3002'

export const useRequirementDraftStore = defineStore('requirementDraft', () => {
  const draft = ref<FPGARequirementDraft>(createInitialRequirementDraft())
  const activeSectionId = ref(fpgaRequirementFormDefinition.sections[0]?.id ?? '')
  const draftId = ref('')
  const draftLookupId = ref('')
  const createdAt = ref<string | null>(null)
  const lastSavedAt = ref<string | null>(null)
  const isDirty = ref(false)
  const isSavingDraft = ref(false)
  const isLoadingDraft = ref(false)
  const isRenderingDocument = ref(false)
  const isValidatingDraft = ref(false)
  const isExportingDocument = ref(false)
  const saveError = ref('')
  const loadError = ref('')
  const renderError = ref('')
  const validationError = ref('')
  const exportError = ref('')
  const renderedDocument = ref<RenderedRequirementDocument | null>(null)
  const validationResult = ref<RequirementDraftValidationResult | null>(null)
  const lastExportedFilename = ref<string | null>(null)

  const activeSection = computed(
    () => fpgaRequirementFormDefinition.sections.find((section) => section.id === activeSectionId.value) ?? null,
  )
  const hasPersistedDraft = computed(() => draftId.value.length > 0)

  function markDirty() {
    isDirty.value = true
    validationError.value = ''
    exportError.value = ''
    lastExportedFilename.value = null
  }

  function setActiveSection(sectionId: string) {
    activeSectionId.value = sectionId
  }

  function setDraftLookupId(value: string) {
    draftLookupId.value = value
  }

  function applyPersistedDraft(envelope: PersistedRequirementDraft) {
    draft.value = normalizeRequirementDraft(envelope.draft)
    draftId.value = envelope.draftId
    draftLookupId.value = envelope.draftId
    createdAt.value = envelope.createdAt
    lastSavedAt.value = envelope.updatedAt
    activeSectionId.value = fpgaRequirementFormDefinition.sections[0]?.id ?? ''
    isDirty.value = false
    saveError.value = ''
    loadError.value = ''
    renderError.value = ''
    validationError.value = ''
    exportError.value = ''
    renderedDocument.value = null
    validationResult.value = null
    lastExportedFilename.value = null
  }

  function serializeDraft(): FPGARequirementDraft {
    return normalizeRequirementDraft(JSON.parse(JSON.stringify(draft.value)) as FPGARequirementDraft)
  }

  function resetDraft() {
    draft.value = createInitialRequirementDraft()
    activeSectionId.value = fpgaRequirementFormDefinition.sections[0]?.id ?? ''
    draftId.value = ''
    draftLookupId.value = ''
    createdAt.value = null
    lastSavedAt.value = null
    isDirty.value = false
    saveError.value = ''
    loadError.value = ''
    renderError.value = ''
    validationError.value = ''
    exportError.value = ''
    renderedDocument.value = null
    validationResult.value = null
    lastExportedFilename.value = null
  }

  function getFieldValue(path: string): unknown {
    return getValueAtPath(draft.value, path)
  }

  function setFieldValue(path: string, value: unknown) {
    setValueAtPath(draft.value as Record<string, unknown>, path, value)
    markDirty()
  }

  function getListItems(path: string): Record<string, unknown>[] {
    const items = getValueAtPath(draft.value, path)
    return Array.isArray(items) ? (items as Record<string, unknown>[]) : []
  }

  function addListItem(path: string, initialValue: Record<string, unknown> = {}) {
    addArrayItemAtPath(draft.value as Record<string, unknown>, path, initialValue)
    markDirty()
  }

  function removeListItem(path: string, index: number) {
    removeArrayItemAtPath(draft.value as Record<string, unknown>, path, index)
    markDirty()
  }

  async function createDraftRecord(): Promise<PersistedRequirementDraft> {
    isSavingDraft.value = true
    saveError.value = ''

    try {
      const envelope = await createRequirementDraft(serializeDraft())
      applyPersistedDraft(envelope)
      return envelope
    } catch (error) {
      saveError.value = error instanceof Error ? error.message : SAVE_CREATE_ERROR
      throw error
    } finally {
      isSavingDraft.value = false
    }
  }

  async function saveDraft(): Promise<PersistedRequirementDraft> {
    if (!draftId.value) {
      return createDraftRecord()
    }

    isSavingDraft.value = true
    saveError.value = ''

    try {
      const envelope = await updateRequirementDraft(draftId.value, serializeDraft())
      applyPersistedDraft(envelope)
      return envelope
    } catch (error) {
      saveError.value = error instanceof Error ? error.message : SAVE_UPDATE_ERROR
      throw error
    } finally {
      isSavingDraft.value = false
    }
  }

  async function loadDraft(targetDraftId = draftLookupId.value): Promise<PersistedRequirementDraft> {
    const normalizedDraftId = targetDraftId.trim()

    if (!normalizedDraftId) {
      const error = new Error(LOAD_ID_REQUIRED_ERROR)
      loadError.value = error.message
      throw error
    }

    isLoadingDraft.value = true
    loadError.value = ''

    try {
      const envelope = await getRequirementDraft(normalizedDraftId)
      applyPersistedDraft(envelope)
      return envelope
    } catch (error) {
      loadError.value = error instanceof Error ? error.message : LOAD_DRAFT_ERROR
      throw error
    } finally {
      isLoadingDraft.value = false
    }
  }

  async function renderDraftDocument(): Promise<RenderedRequirementDocument> {
    if (!draftId.value) {
      const error = new Error(RENDER_SAVE_REQUIRED_ERROR)
      renderError.value = error.message
      throw error
    }

    isRenderingDocument.value = true
    renderError.value = ''

    try {
      const document = await renderRequirementSpecDocument(draftId.value)
      renderedDocument.value = document
      return document
    } catch (error) {
      renderError.value = error instanceof Error ? error.message : RENDER_DRAFT_ERROR
      throw error
    } finally {
      isRenderingDocument.value = false
    }
  }

  async function validateDraftRecord(): Promise<RequirementDraftValidationResult> {
    if (!draftId.value) {
      const error = new Error(VALIDATE_SAVE_REQUIRED_ERROR)
      validationError.value = error.message
      throw error
    }

    isValidatingDraft.value = true
    validationError.value = ''

    try {
      const result = await validateRequirementDraft(draftId.value)
      validationResult.value = result
      return result
    } catch (error) {
      validationResult.value = null
      validationError.value = error instanceof Error ? error.message : VALIDATE_DRAFT_ERROR
      throw error
    } finally {
      isValidatingDraft.value = false
    }
  }

  async function exportDraftDocument(): Promise<ExportedRequirementDocumentFile> {
    if (!draftId.value) {
      const error = new Error(EXPORT_SAVE_REQUIRED_ERROR)
      exportError.value = error.message
      throw error
    }

    if (isDirty.value) {
      const error = new Error(EXPORT_DIRTY_DRAFT_ERROR)
      exportError.value = error.message
      throw error
    }

    isExportingDocument.value = true
    exportError.value = ''

    try {
      const exportedDocument = await exportRequirementSpecDocument(draftId.value)
      triggerBrowserDownload(exportedDocument.blob, exportedDocument.filename)
      lastExportedFilename.value = exportedDocument.filename
      return exportedDocument
    } catch (error) {
      lastExportedFilename.value = null
      exportError.value = error instanceof Error ? error.message : EXPORT_DRAFT_ERROR
      throw error
    } finally {
      isExportingDocument.value = false
    }
  }

  return {
    activeSection,
    activeSectionId,
    addListItem,
    createDraftRecord,
    createdAt,
    draft,
    draftId,
    draftLookupId,
    exportDraftDocument,
    exportError,
    getFieldValue,
    getListItems,
    hasPersistedDraft,
    isDirty,
    isExportingDocument,
    isLoadingDraft,
    isRenderingDocument,
    isSavingDraft,
    isValidatingDraft,
    lastSavedAt,
    lastExportedFilename,
    loadDraft,
    loadError,
    renderDraftDocument,
    renderError,
    renderedDocument,
    removeListItem,
    resetDraft,
    saveDraft,
    saveError,
    setActiveSection,
    setDraftLookupId,
    setFieldValue,
    validateDraftRecord,
    validationError,
    validationResult,
  }
})
