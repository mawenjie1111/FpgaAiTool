<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

import { RequirementFieldRenderer } from '../components/workbench'
import { fpgaRequirementFormDefinition } from '../config'
import { useRequirementDraftStore } from '../stores/requirement-draft'
import type { FieldDefinition, RequirementDraftValidationIssue, RequirementDraftValidationResult } from '../types'

const uiText = {
  sectionNavigation: '\u7ae0\u8282\u5bfc\u822a',
  defaultWorkbenchTitle: 'FPGA \u9700\u6c42\u5de5\u4f5c\u53f0',
  draftDirty: '\u8349\u7a3f\u5df2\u4fee\u6539',
  draftClean: '\u8349\u7a3f\u672a\u4fee\u6539',
  draftIdTag: '\u8349\u7a3f ID\uff1a',
  draftLookupPlaceholder: '\u8f93\u5165\u8349\u7a3f ID',
  loadDraft: '\u8bfb\u53d6\u8349\u7a3f',
  saveDraft: '\u4fdd\u5b58\u8349\u7a3f',
  validateDraft: '\u6821\u9a8c\u8349\u7a3f',
  renderDocument: '\u751f\u6210\u89c4\u8303\u6587\u6863',
  exportDocument: '\u5bfc\u51fa\u6587\u6863',
  resetDraft: '\u65b0\u5efa\u8349\u7a3f',
  tipsHeading: '\u586b\u5199\u63d0\u793a',
  validationHeading: '\u8349\u7a3f\u6821\u9a8c',
  previewHeading: '\u89c4\u8303\u6587\u6863\u9884\u89c8',
  saveFailed: '\u4fdd\u5b58\u5931\u8d25',
  loadFailed: '\u8bfb\u53d6\u5931\u8d25',
  validationFailed: '\u6821\u9a8c\u5931\u8d25',
  renderFailed: '\u751f\u6210\u5931\u8d25',
  exportFailed: '\u5bfc\u51fa\u5931\u8d25',
  currentDraftPrefix: '\u5f53\u524d\u8349\u7a3f ID\uff1a',
  lastSavedPrefix: '\u6700\u8fd1\u4fdd\u5b58\u65f6\u95f4\uff1a',
  validatedAtPrefix: '\u6821\u9a8c\u65f6\u95f4\uff1a',
  renderedAtPrefix: '\u751f\u6210\u65f6\u95f4\uff1a',
  draftNotPersistedTitle: '\u5f53\u524d\u8349\u7a3f\u5c1a\u672a\u6301\u4e45\u5316',
  draftNotPersistedDescription:
    '\u70b9\u51fb\u201c\u4fdd\u5b58\u8349\u7a3f\u201d\u540e\uff0c\u7cfb\u7edf\u4f1a\u5728\u540e\u7aef\u521b\u5efa\u8349\u7a3f\u8bb0\u5f55\u5e76\u8fd4\u56de\u8349\u7a3f ID\u3002',
  saveCreatedSuccess: '\u8349\u7a3f\u5df2\u521b\u5efa\u5e76\u4fdd\u5b58\u3002',
  saveUpdatedSuccess: '\u8349\u7a3f\u5df2\u4fdd\u5b58\u3002',
  saveErrorFallback: '\u8349\u7a3f\u4fdd\u5b58\u5931\u8d25\u3002',
  loadSuccess: '\u8349\u7a3f\u5df2\u52a0\u8f7d\u3002',
  loadErrorFallback: '\u8349\u7a3f\u8bfb\u53d6\u5931\u8d25\u3002',
  validateSuccess: '\u8349\u7a3f\u6821\u9a8c\u901a\u8fc7\u3002',
  validateWarning: '\u8349\u7a3f\u6821\u9a8c\u5b8c\u6210\uff0c\u5b58\u5728\u63d0\u9192\u9879\u3002',
  validateInvalid: '\u8349\u7a3f\u6821\u9a8c\u5b8c\u6210\uff0c\u5b58\u5728\u9700\u8981\u4fee\u6b63\u7684\u95ee\u9898\u3002',
  validateErrorFallback: '\u8349\u7a3f\u6821\u9a8c\u5931\u8d25\u3002',
  renderSuccess: '\u89c4\u8303\u6587\u6863\u5df2\u751f\u6210\u3002',
  renderErrorFallback: '\u89c4\u8303\u6587\u6863\u751f\u6210\u5931\u8d25\u3002',
  exportSuccessPrefix: '\u89c4\u8303\u6587\u6863\u5df2\u5bfc\u51fa\uff1a',
  exportErrorFallback: '\u89c4\u8303\u6587\u6863\u5bfc\u51fa\u5931\u8d25\u3002',
  exportSaveRequiredTitle: '\u4fdd\u5b58\u540e\u53ef\u5bfc\u51fa\u6587\u6863',
  exportSaveRequiredDescription:
    '\u5bfc\u51fa\u529f\u80fd\u4f1a\u4f7f\u7528\u540e\u7aef\u5df2\u4fdd\u5b58\u8349\u7a3f\u751f\u6210\u9644\u4ef6\uff0c\u8bf7\u5148\u4fdd\u5b58\u5f53\u524d\u8349\u7a3f\u3002',
  exportDirtyTitle: '\u5bfc\u51fa\u524d\u8bf7\u5148\u4fdd\u5b58\u6700\u65b0\u4fee\u6539',
  exportDirtyDescription:
    '\u5f53\u524d\u5b58\u5728\u672a\u4fdd\u5b58\u4fee\u6539\uff0c\u8bf7\u5148\u4fdd\u5b58\u540e\u518d\u5bfc\u51fa\uff0c\u907f\u514d\u4e0b\u8f7d\u5230\u65e7\u7248\u89c4\u8303\u6587\u6863\u3002',
  exportReadyTitle: '\u5f53\u524d\u8349\u7a3f\u53ef\u5bfc\u51fa',
  exportReadyDescription:
    '\u5f53\u524d\u8349\u7a3f\u5df2\u4fdd\u5b58\u4e14\u6ca1\u6709\u672a\u4fdd\u5b58\u4fee\u6539\uff0c\u53ef\u4ee5\u76f4\u63a5\u5bfc\u51fa Markdown \u89c4\u8303\u6587\u6863\u3002',
  exportSuccessTitle: '\u6587\u6863\u5bfc\u51fa\u6210\u529f',
  exportSuccessDescriptionPrefix: '\u6700\u8fd1\u4e00\u6b21\u5bfc\u51fa\u6587\u4ef6\uff1a',
  validationEmptyTitle: '\u5c1a\u672a\u6267\u884c\u8349\u7a3f\u6821\u9a8c',
  validationEmptyDescription:
    '\u4fdd\u5b58\u8349\u7a3f\u540e\uff0c\u70b9\u51fb\u201c\u6821\u9a8c\u8349\u7a3f\u201d\u68c0\u67e5\u5fc5\u586b\u9879\u7f3a\u5931\u548c\u57fa\u672c\u4e00\u81f4\u6027\u95ee\u9898\u3002',
  validationStaleDescription:
    '\u5f53\u524d\u8349\u7a3f\u5df2\u4fee\u6539\uff0c\u6821\u9a8c\u7ed3\u679c\u53ef\u80fd\u4e0e\u6700\u65b0\u7f16\u8f91\u5185\u5bb9\u4e0d\u4e00\u81f4\uff0c\u8bf7\u5148\u4fdd\u5b58\u518d\u91cd\u65b0\u6821\u9a8c\u3002',
  validationValidTitle: '\u8349\u7a3f\u6821\u9a8c\u901a\u8fc7',
  validationValidDescription: '\u5f53\u524d\u5df2\u4fdd\u5b58\u8349\u7a3f\u672a\u53d1\u73b0\u963b\u585e\u95ee\u9898\u3002',
  validationWarningTitle: '\u8349\u7a3f\u5b58\u5728\u63d0\u9192\u9879',
  validationInvalidTitle: '\u8349\u7a3f\u5b58\u5728\u963b\u585e\u95ee\u9898',
  validationSummaryErrors: '\u9519\u8bef',
  validationSummaryWarnings: '\u8b66\u544a',
  validationSummaryTotal: '\u603b\u95ee\u9898\u6570',
  validationIssuesHeading: '\u95ee\u9898\u660e\u7ec6',
  validationLocationFallback: '\u901a\u7528\u6821\u9a8c',
  previewEmptyTitle: '\u5c1a\u672a\u751f\u6210\u89c4\u8303\u6587\u6863',
  previewEmptyDescription:
    '\u8bf7\u5148\u4fdd\u5b58\u8349\u7a3f\uff0c\u7136\u540e\u70b9\u51fb\u201c\u751f\u6210\u89c4\u8303\u6587\u6863\u201d\u5728\u540e\u7aef\u6e32\u67d3\u9884\u89c8\u5185\u5bb9\u3002',
  previewStaleDescription:
    '\u5f53\u524d\u8349\u7a3f\u5df2\u4fee\u6539\uff0c\u9884\u89c8\u53ef\u80fd\u4e0e\u6700\u65b0\u7f16\u8f91\u5185\u5bb9\u4e0d\u4e00\u81f4\uff0c\u8bf7\u5148\u4fdd\u5b58\u518d\u91cd\u65b0\u751f\u6210\u3002',
  markdownLabel: 'Markdown',
} as const

const workbenchTips = [
  {
    title: '\u5148\u8865\u9f50\u57fa\u7840\u4fe1\u606f',
    detail:
      '\u4f18\u5148\u5b8c\u6210\u6a21\u5757\u540d\u79f0\u3001\u6587\u6863\u72b6\u6001\u3001\u76ee\u6807\u5e73\u53f0\u548c\u4e3b\u65f6\u949f\u7b49\u5fc5\u586b\u5185\u5bb9\u3002',
  },
  {
    title: '\u6309\u7ed3\u6784\u5f55\u5165\u91cd\u590d\u9879',
    detail:
      '\u7aef\u53e3\u5217\u8868\u548c\u9a8c\u8bc1\u573a\u666f\u652f\u6301\u9010\u6761\u65b0\u589e\uff0c\u5efa\u8bae\u6309\u771f\u5b9e\u6a21\u5757\u7ed3\u6784\u4f9d\u6b21\u586b\u5199\u3002',
  },
  {
    title: '\u5148\u628a\u8349\u7a3f\u6301\u4e45\u5316',
    detail:
      '\u9996\u6b21\u4fdd\u5b58\u540e\u4f1a\u751f\u6210\u8349\u7a3f ID\uff0c\u540e\u7eed\u53ef\u4ee5\u901a\u8fc7\u8be5 ID \u91cd\u65b0\u52a0\u8f7d\u540c\u4e00\u4efd\u9700\u6c42\u8349\u7a3f\u3002',
  },
]

const store = useRequirementDraftStore()
const {
  activeSection,
  activeSectionId,
  draftId,
  draftLookupId,
  hasPersistedDraft,
  isDirty,
  isExportingDocument,
  isLoadingDraft,
  isRenderingDocument,
  isSavingDraft,
  isValidatingDraft,
  lastExportedFilename,
  lastSavedAt,
  exportError,
  loadError,
  renderError,
  renderedDocument,
  saveError,
  validationError,
  validationResult,
} = storeToRefs(store)

const validationFieldLabels = buildValidationFieldLabels()

const persistenceAlert = computed(() => {
  if (saveError.value) {
    return {
      type: 'error' as const,
      title: uiText.saveFailed,
      description: saveError.value,
    }
  }

  if (loadError.value) {
    return {
      type: 'error' as const,
      title: uiText.loadFailed,
      description: loadError.value,
    }
  }

  if (draftId.value && lastSavedAt.value) {
    return {
      type: 'success' as const,
      title: `${uiText.currentDraftPrefix}${draftId.value}`,
      description: `${uiText.lastSavedPrefix}${formatTimestamp(lastSavedAt.value)}`,
    }
  }

  return {
    type: 'info' as const,
    title: uiText.draftNotPersistedTitle,
    description: uiText.draftNotPersistedDescription,
  }
})

const previewAlert = computed(() => {
  if (renderError.value) {
    return {
      type: 'error' as const,
      title: uiText.renderFailed,
      description: renderError.value,
    }
  }

  if (!draftId.value) {
    return {
      type: 'info' as const,
      title: uiText.previewEmptyTitle,
      description: uiText.previewEmptyDescription,
    }
  }

  if (isDirty.value && renderedDocument.value) {
    return {
      type: 'warning' as const,
      title: uiText.previewHeading,
      description: uiText.previewStaleDescription,
    }
  }

  return null
})

const validationAlert = computed(() => {
  if (validationError.value) {
    return {
      type: 'error' as const,
      title: uiText.validationFailed,
      description: validationError.value,
    }
  }

  if (!draftId.value) {
    return {
      type: 'info' as const,
      title: uiText.draftNotPersistedTitle,
      description: uiText.validationEmptyDescription,
    }
  }

  if (!validationResult.value) {
    return {
      type: 'info' as const,
      title: uiText.validationEmptyTitle,
      description: uiText.validationEmptyDescription,
    }
  }

  const base = createValidationAlert(validationResult.value)

  if (!isDirty.value) {
    return base
  }

  return {
    ...base,
    description: `${base.description} ${uiText.validationStaleDescription}`,
  }
})

const exportAlert = computed(() => {
  if (exportError.value && draftId.value && !isDirty.value) {
    return {
      type: 'error' as const,
      title: uiText.exportFailed,
      description: exportError.value,
    }
  }

  if (!draftId.value) {
    return {
      type: 'info' as const,
      title: uiText.exportSaveRequiredTitle,
      description: uiText.exportSaveRequiredDescription,
    }
  }

  if (isDirty.value) {
    return {
      type: 'warning' as const,
      title: uiText.exportDirtyTitle,
      description: uiText.exportDirtyDescription,
    }
  }

  if (lastExportedFilename.value) {
    return {
      type: 'success' as const,
      title: uiText.exportSuccessTitle,
      description: `${uiText.exportSuccessDescriptionPrefix}${lastExportedFilename.value}`,
    }
  }

  return {
    type: 'info' as const,
    title: uiText.exportReadyTitle,
    description: uiText.exportReadyDescription,
  }
})

function formatTimestamp(timestamp: string): string {
  return new Date(timestamp).toLocaleString('zh-CN', {
    hour12: false,
  })
}

function buildValidationFieldLabels(): Record<string, string> {
  const labels: Record<string, string> = {}

  function registerField(field: FieldDefinition, parentPath?: string, parentLabel?: string) {
    const normalizedPath = parentPath ? `${parentPath}.*.${field.path}` : field.path
    const normalizedLabel = parentLabel ? `${parentLabel} / ${field.label}` : field.label

    labels[normalizedPath] = normalizedLabel

    if (field.kind !== 'list') {
      return
    }

    for (const childField of field.fields) {
      registerField(childField, normalizedPath, normalizedLabel)
    }
  }

  for (const section of fpgaRequirementFormDefinition.sections) {
    for (const group of section.groups) {
      for (const field of group.fields) {
        registerField(field)
      }
    }
  }

  return labels
}

function normalizeValidationPath(path: string): string {
  return path.replace(/\.\d+(?=\.|$)/g, '.*')
}

function getIssueItemIndex(path: string): number | null {
  const match = path.match(/\.(\d+)(?=\.|$)/)
  return match ? Number(match[1]) + 1 : null
}

function formatValidationPath(issue: RequirementDraftValidationIssue): string {
  const normalizedPath = normalizeValidationPath(issue.path)
  const label = validationFieldLabels[normalizedPath] ?? validationFieldLabels[issue.path]

  if (!label) {
    return issue.path || uiText.validationLocationFallback
  }

  const itemIndex = getIssueItemIndex(issue.path)
  return itemIndex == null ? label : `${label}（第 ${itemIndex} 项）`
}

function createValidationAlert(result: RequirementDraftValidationResult) {
  if (result.summary.status === 'invalid') {
    return {
      type: 'error' as const,
      title: uiText.validationInvalidTitle,
      description: `发现 ${result.summary.errorCount} 个错误，${result.summary.warningCount} 个警告。`,
    }
  }

  if (result.summary.status === 'warning') {
    return {
      type: 'warning' as const,
      title: uiText.validationWarningTitle,
      description: `发现 ${result.summary.warningCount} 个提醒项，请确认是否需要补充。`,
    }
  }

  return {
    type: 'success' as const,
    title: uiText.validationValidTitle,
    description: uiText.validationValidDescription,
  }
}

function getValidationIssueTagType(severity: RequirementDraftValidationIssue['severity']) {
  return severity === 'error' ? 'danger' : 'warning'
}

function getValidationIssueTagLabel(severity: RequirementDraftValidationIssue['severity']) {
  return severity === 'error' ? uiText.validationSummaryErrors : uiText.validationSummaryWarnings
}

function handleSelectSection(sectionId: string) {
  store.setActiveSection(sectionId)
}

function handleResetDraft() {
  store.resetDraft()
}

function handleDraftLookupIdInput(value: string) {
  store.setDraftLookupId(value)
}

async function handleSaveDraft() {
  const isFirstPersist = !hasPersistedDraft.value

  try {
    await store.saveDraft()
    ElMessage.success(isFirstPersist ? uiText.saveCreatedSuccess : uiText.saveUpdatedSuccess)
  } catch {
    ElMessage.error(store.saveError || uiText.saveErrorFallback)
  }
}

async function handleLoadDraft() {
  try {
    await store.loadDraft()
    ElMessage.success(uiText.loadSuccess)
  } catch {
    ElMessage.error(store.loadError || uiText.loadErrorFallback)
  }
}

async function handleRenderDocument() {
  try {
    await store.renderDraftDocument()
    ElMessage.success(uiText.renderSuccess)
  } catch {
    ElMessage.error(store.renderError || uiText.renderErrorFallback)
  }
}

async function handleExportDocument() {
  try {
    const exportedDocument = await store.exportDraftDocument()
    ElMessage.success(`${uiText.exportSuccessPrefix} ${exportedDocument.filename}`)
  } catch {
    if (!hasPersistedDraft.value || isDirty.value) {
      ElMessage.warning(store.exportError || uiText.exportErrorFallback)
      return
    }

    ElMessage.error(store.exportError || uiText.exportErrorFallback)
  }
}

async function handleValidateDraft() {
  try {
    const result = await store.validateDraftRecord()

    if (result.summary.status === 'invalid') {
      ElMessage.warning(uiText.validateInvalid)
      return
    }

    if (result.summary.status === 'warning') {
      ElMessage.warning(uiText.validateWarning)
      return
    }

    ElMessage.success(uiText.validateSuccess)
  } catch {
    ElMessage.error(store.validationError || uiText.validateErrorFallback)
  }
}
</script>

<template>
  <section class="workbench-layout">
    <aside class="workbench-sidebar">
      <el-card class="workbench-panel" shadow="never">
        <template #header>
          <div class="card-heading">{{ uiText.sectionNavigation }}</div>
        </template>

        <div class="workbench-section-list">
          <button
            v-for="section in fpgaRequirementFormDefinition.sections"
            :key="section.id"
            :class="['workbench-section-button', { 'is-active': activeSectionId === section.id }]"
            type="button"
            @click="handleSelectSection(section.id)"
          >
            <strong>{{ section.title }}</strong>
            <span>{{ section.description }}</span>
          </button>
        </div>
      </el-card>
    </aside>

    <div class="workbench-main">
      <el-card class="workbench-panel" shadow="never">
        <template #header>
          <div class="workbench-header">
            <div class="workbench-header__intro">
              <div class="card-heading">{{ activeSection?.title ?? uiText.defaultWorkbenchTitle }}</div>
              <p class="stack-summary">{{ activeSection?.description }}</p>

              <div class="workbench-header__meta">
                <el-tag :type="isDirty ? 'warning' : 'success'" effect="dark" round>
                  {{ isDirty ? uiText.draftDirty : uiText.draftClean }}
                </el-tag>
                <el-tag v-if="draftId" type="info" round>{{ uiText.draftIdTag }}{{ draftId }}</el-tag>
              </div>
            </div>

            <div class="workbench-header__actions">
              <div class="draft-toolbar">
                <div class="draft-toolbar__row">
                  <el-input
                    :model-value="draftLookupId"
                    clearable
                    :placeholder="uiText.draftLookupPlaceholder"
                    @update:model-value="handleDraftLookupIdInput"
                  />
                  <el-button plain :loading="isLoadingDraft" @click="handleLoadDraft">
                    {{ uiText.loadDraft }}
                  </el-button>
                </div>

                <div class="draft-toolbar__row">
                  <el-button type="primary" :loading="isSavingDraft" @click="handleSaveDraft">
                    {{ uiText.saveDraft }}
                  </el-button>
                  <el-button type="success" plain :loading="isValidatingDraft" @click="handleValidateDraft">
                    {{ uiText.validateDraft }}
                  </el-button>
                  <el-button :loading="isRenderingDocument" @click="handleRenderDocument">
                    {{ uiText.renderDocument }}
                  </el-button>
                  <el-button type="warning" plain :loading="isExportingDocument" @click="handleExportDocument">
                    {{ uiText.exportDocument }}
                  </el-button>
                  <el-button plain @click="handleResetDraft">{{ uiText.resetDraft }}</el-button>
                </div>
              </div>
            </div>
          </div>
        </template>

        <el-alert
          :closable="false"
          :description="persistenceAlert.description"
          :title="persistenceAlert.title"
          :type="persistenceAlert.type"
          class="workbench-alert"
          show-icon
        />

        <el-alert
          :closable="false"
          :description="exportAlert.description"
          :title="exportAlert.title"
          :type="exportAlert.type"
          class="workbench-alert"
          show-icon
        />

        <el-form label-position="top" class="workbench-form">
          <section
            v-for="group in activeSection?.groups ?? []"
            :key="group.id"
            class="workbench-group"
          >
            <div class="workbench-group__header">
              <h3>{{ group.title }}</h3>
              <p v-if="group.description">{{ group.description }}</p>
            </div>

            <div :class="['field-grid', `field-grid--${group.layout ?? 'single-column'}`]">
              <RequirementFieldRenderer
                v-for="field in group.fields"
                :key="field.id"
                :field="field"
              />
            </div>
          </section>
        </el-form>
      </el-card>
    </div>

    <aside class="workbench-preview">
      <el-card class="workbench-panel" shadow="never">
        <template #header>
          <div class="card-heading">{{ uiText.validationHeading }}</div>
        </template>

        <el-alert
          :closable="false"
          :description="validationAlert.description"
          :title="validationAlert.title"
          :type="validationAlert.type"
          class="workbench-alert"
          show-icon
        />

        <template v-if="validationResult">
          <div class="preview-meta">
            <span>{{ uiText.draftIdTag }}{{ validationResult.draftId }}</span>
            <span>{{ uiText.validatedAtPrefix }}{{ formatTimestamp(validationResult.validatedAt) }}</span>
          </div>

          <div class="validation-metrics">
            <div class="validation-metric">
              <strong>{{ validationResult.summary.errorCount }}</strong>
              <span>{{ uiText.validationSummaryErrors }}</span>
            </div>
            <div class="validation-metric">
              <strong>{{ validationResult.summary.warningCount }}</strong>
              <span>{{ uiText.validationSummaryWarnings }}</span>
            </div>
            <div class="validation-metric">
              <strong>{{ validationResult.summary.issueCount }}</strong>
              <span>{{ uiText.validationSummaryTotal }}</span>
            </div>
          </div>

          <div v-if="validationResult.issues.length" class="validation-summary">
            <div class="card-heading">{{ uiText.validationIssuesHeading }}</div>

            <ul class="validation-issue-list">
              <li
                v-for="issue in validationResult.issues"
                :key="`${issue.severity}-${issue.path}-${issue.message}`"
                class="validation-issue-item"
              >
                <div class="validation-issue-item__meta">
                  <el-tag :type="getValidationIssueTagType(issue.severity)" effect="light" round>
                    {{ getValidationIssueTagLabel(issue.severity) }}
                  </el-tag>
                  <span class="validation-path">{{ formatValidationPath(issue) }}</span>
                </div>
                <p>{{ issue.message }}</p>
                <code>{{ issue.path || uiText.validationLocationFallback }}</code>
              </li>
            </ul>
          </div>
        </template>
      </el-card>

      <el-card class="workbench-panel" shadow="never">
        <template #header>
          <div class="card-heading">
            {{ renderedDocument ? uiText.previewHeading : uiText.tipsHeading }}
          </div>
        </template>

        <template v-if="renderedDocument">
          <el-alert
            v-if="previewAlert"
            :closable="false"
            :description="previewAlert.description"
            :title="previewAlert.title"
            :type="previewAlert.type"
            class="workbench-alert"
            show-icon
          />

          <div class="preview-meta">
            <span>{{ uiText.draftIdTag }}{{ renderedDocument.draftId }}</span>
            <span>{{ uiText.markdownLabel }}</span>
            <span>{{ uiText.renderedAtPrefix }}{{ formatTimestamp(renderedDocument.renderedAt) }}</span>
          </div>

          <pre class="draft-preview">{{ renderedDocument.content }}</pre>
        </template>

        <template v-else>
          <el-alert
            v-if="previewAlert"
            :closable="false"
            :description="previewAlert.description"
            :title="previewAlert.title"
            :type="previewAlert.type"
            class="workbench-alert"
            show-icon
          />

          <ul class="step-list">
            <li v-for="tip in workbenchTips" :key="tip.title" class="step-item">
              <strong>{{ tip.title }}</strong>
              <span>{{ tip.detail }}</span>
            </li>
          </ul>
        </template>
      </el-card>
    </aside>
  </section>
</template>
