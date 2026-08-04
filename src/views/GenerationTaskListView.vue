<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { storeToRefs } from 'pinia'
import { computed, ref } from 'vue'

import { buildGenerationTaskEventsPath } from '../api/generation-tasks'
import { useGenerationTaskStore } from '../stores/generation-tasks'
import type {
  GenerationTask,
  GenerationTaskKind,
  GenerationTaskKindFilter,
  GenerationTaskStatus,
  GenerationTaskStatusFilter,
} from '../types'

const taskStore = useGenerationTaskStore()
const { filteredTasks, filters, lastRefreshedAt, selectedTask, summary } = storeToRefs(taskStore)
const isDetailDrawerOpen = ref(false)

const kindOptions: Array<{ label: string; value: GenerationTaskKindFilter }> = [
  { label: '全部类型', value: 'all' },
  { label: '文档生成', value: 'document' },
  { label: '代码生成', value: 'code' },
  { label: '架构生成', value: 'architecture' },
  { label: '需求生成', value: 'requirement' },
]

const statusOptions: Array<{ label: string; value: GenerationTaskStatusFilter }> = [
  { label: '全部状态', value: 'all' },
  { label: '等待中', value: 'queued' },
  { label: '运行中', value: 'running' },
  { label: '已完成', value: 'succeeded' },
  { label: '失败', value: 'failed' },
  { label: '已取消', value: 'canceled' },
]

const kindLabelMap: Record<GenerationTaskKind, string> = {
  document: '文档生成',
  code: '代码生成',
  architecture: '架构生成',
  requirement: '需求生成',
}

const statusMetaMap: Record<GenerationTaskStatus, { label: string; type: 'success' | 'warning' | 'info' | 'danger' }> =
  {
    queued: { label: '等待中', type: 'info' },
    running: { label: '运行中', type: 'warning' },
    succeeded: { label: '已完成', type: 'success' },
    failed: { label: '失败', type: 'danger' },
    canceled: { label: '已取消', type: 'info' },
  }

const summaryCards = computed(() => [
  {
    label: '全部任务',
    value: summary.value.all,
    detail: '已提交的生成记录',
  },
  {
    label: '运行队列',
    value: summary.value.active,
    detail: '等待中与运行中',
  },
  {
    label: '已完成',
    value: summary.value.succeeded,
    detail: '可查看结果入口',
  },
  {
    label: '失败',
    value: summary.value.failed,
    detail: '可预留重试动作',
  },
  {
    label: '已取消',
    value: summary.value.canceled,
    detail: '已停止的生成任务',
  },
])

function formatDateTime(value?: string | null): string {
  if (!value) {
    return '--'
  }

  return new Intl.DateTimeFormat('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

function openTaskDetail(task: GenerationTask) {
  taskStore.selectTask(task.taskId)
  isDetailDrawerOpen.value = true
}

function handleRefresh() {
  taskStore.refreshMockTasks()
  ElMessage.info('当前为前端预览数据，后续将接入真实任务刷新接口。')
}

function handleTaskAction(task: GenerationTask) {
  if (task.status === 'queued' || task.status === 'running') {
    ElMessage.info('取消任务接口已预留，后续接入 agent 任务调度后生效。')
    return
  }

  if (task.status === 'failed') {
    ElMessage.info('重试任务接口已预留，后续接入生成服务后生效。')
    return
  }

  if (task.status === 'succeeded') {
    ElMessage.info('结果查看入口已预留，后续将打开生成产物或下载文件。')
    return
  }

  ElMessage.info('该任务暂无可执行操作。')
}

function getTaskActionLabel(task: GenerationTask): string {
  if (task.status === 'queued' || task.status === 'running') {
    return '取消'
  }

  if (task.status === 'failed') {
    return '重试'
  }

  if (task.status === 'succeeded') {
    return '结果'
  }

  return '查看'
}
</script>

<template>
  <section class="generation-task-view">
    <div class="workspace-page-heading generation-task-heading">
      <div>
        <p class="eyebrow">生成列表</p>
        <h2>生成任务队列与记录</h2>
        <p>统一查看文档、代码、架构和需求生成任务，后续 agent 线程执行结果会在这里沉淀。</p>
      </div>

      <el-button type="primary" plain @click="handleRefresh">刷新</el-button>
    </div>

    <div class="generation-summary-grid">
      <el-card v-for="card in summaryCards" :key="card.label" class="content-card generation-summary-card" shadow="never">
        <p class="status-card__label">{{ card.label }}</p>
        <p class="status-card__value">{{ card.value }}</p>
        <p class="status-card__hint">{{ card.detail }}</p>
      </el-card>
    </div>

    <el-card class="content-card generation-task-board" shadow="never">
      <template #header>
        <div class="generation-task-board__header">
          <div>
            <div class="card-heading">任务记录</div>
            <p>当前展示前端预览数据，接口边界已为后续真实生成任务预留。</p>
          </div>
          <span>最近刷新：{{ formatDateTime(lastRefreshedAt) }}</span>
        </div>
      </template>

      <div class="generation-task-toolbar">
        <el-select v-model="filters.kind" aria-label="任务类型筛选">
          <el-option v-for="option in kindOptions" :key="option.value" :label="option.label" :value="option.value" />
        </el-select>

        <el-select v-model="filters.status" aria-label="任务状态筛选">
          <el-option v-for="option in statusOptions" :key="option.value" :label="option.label" :value="option.value" />
        </el-select>

        <el-input
          v-model="filters.searchText"
          clearable
          placeholder="搜索任务名称、来源功能或任务 ID"
        />
      </div>

      <el-table :data="filteredTasks" row-key="taskId" class="generation-task-table">
        <el-table-column label="任务名称" min-width="220">
          <template #default="{ row }: { row: GenerationTask }">
            <div class="generation-task-title">
              <strong>{{ row.title }}</strong>
              <span>{{ row.taskId }}</span>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="类型" width="110">
          <template #default="{ row }: { row: GenerationTask }">
            <el-tag effect="plain">{{ kindLabelMap[row.kind] }}</el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="sourceFeature" label="来源功能" min-width="130" />

        <el-table-column label="状态" width="110">
          <template #default="{ row }: { row: GenerationTask }">
            <el-tag :type="statusMetaMap[row.status].type" effect="dark">
              {{ statusMetaMap[row.status].label }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column label="进度" min-width="150">
          <template #default="{ row }: { row: GenerationTask }">
            <el-progress :percentage="row.progress" :stroke-width="8" />
          </template>
        </el-table-column>

        <el-table-column label="更新时间" width="130">
          <template #default="{ row }: { row: GenerationTask }">
            {{ formatDateTime(row.updatedAt) }}
          </template>
        </el-table-column>

        <el-table-column label="操作" width="140" fixed="right">
          <template #default="{ row }: { row: GenerationTask }">
            <div class="generation-task-actions">
              <el-button text type="primary" @click="openTaskDetail(row)">详情</el-button>
              <el-button text @click="handleTaskAction(row)">{{ getTaskActionLabel(row) }}</el-button>
            </div>
          </template>
        </el-table-column>

        <template #empty>
          <el-empty description="没有匹配的生成任务" />
        </template>
      </el-table>
    </el-card>

    <el-drawer v-model="isDetailDrawerOpen" title="任务详情" size="520px">
      <div v-if="selectedTask" class="generation-task-detail">
        <header>
          <div>
            <p class="eyebrow">{{ kindLabelMap[selectedTask.kind] }}</p>
            <h3>{{ selectedTask.title }}</h3>
            <span>{{ selectedTask.taskId }}</span>
          </div>
          <el-tag :type="statusMetaMap[selectedTask.status].type" effect="dark">
            {{ statusMetaMap[selectedTask.status].label }}
          </el-tag>
        </header>

        <el-progress :percentage="selectedTask.progress" :stroke-width="10" />

        <el-descriptions :column="1" border>
          <el-descriptions-item label="来源功能">{{ selectedTask.sourceFeature }}</el-descriptions-item>
          <el-descriptions-item label="线程标识">
            {{ selectedTask.agentThreadId ?? '后续提交生成后写入' }}
          </el-descriptions-item>
          <el-descriptions-item label="事件入口">
            {{ buildGenerationTaskEventsPath(selectedTask.taskId) }}
          </el-descriptions-item>
          <el-descriptions-item label="创建时间">{{ formatDateTime(selectedTask.createdAt) }}</el-descriptions-item>
          <el-descriptions-item label="更新时间">{{ formatDateTime(selectedTask.updatedAt) }}</el-descriptions-item>
        </el-descriptions>

        <section>
          <h4>输入摘要</h4>
          <p>{{ selectedTask.inputSummary }}</p>
        </section>

        <el-alert
          v-if="selectedTask.errorMessage"
          :title="selectedTask.errorMessage"
          type="error"
          show-icon
          :closable="false"
        />

        <section>
          <h4>执行日志</h4>
          <ul class="generation-event-list">
            <li v-for="event in selectedTask.events" :key="event.eventId">
              <span>{{ formatDateTime(event.occurredAt) }}</span>
              <p>{{ event.message }}</p>
            </li>
          </ul>
        </section>

        <section>
          <h4>生成产物</h4>
          <div v-if="selectedTask.artifacts.length" class="generation-artifact-list">
            <div v-for="artifact in selectedTask.artifacts" :key="artifact.artifactId" class="generation-artifact-item">
              <strong>{{ artifact.name }}</strong>
              <span>{{ artifact.mediaType }} · {{ artifact.sizeLabel ?? '大小待返回' }}</span>
            </div>
          </div>
          <el-empty v-else description="暂无生成产物" :image-size="72" />
        </section>

        <footer>
          <el-button @click="isDetailDrawerOpen = false">关闭</el-button>
          <el-button type="primary" plain @click="handleTaskAction(selectedTask)">
            {{ getTaskActionLabel(selectedTask) }}
          </el-button>
        </footer>
      </div>
    </el-drawer>
  </section>
</template>
