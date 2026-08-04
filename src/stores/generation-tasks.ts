import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import type {
  GenerationTask,
  GenerationTaskKindFilter,
  GenerationTaskListFilters,
  GenerationTaskStatusFilter,
} from '../types'

const mockGenerationTasks: GenerationTask[] = [
  {
    taskId: 'gen-doc-20260804-001',
    title: '模块需求规格文档生成',
    kind: 'document',
    sourceFeature: '模块需求设计',
    status: 'succeeded',
    progress: 100,
    inputSummary: '基于当前 FPGA 模块需求草稿生成 Markdown 规格文档。',
    createdAt: '2026-08-04T09:18:00+08:00',
    updatedAt: '2026-08-04T09:24:00+08:00',
    startedAt: '2026-08-04T09:19:00+08:00',
    completedAt: '2026-08-04T09:24:00+08:00',
    agentThreadId: 'thread-doc-spec-001',
    artifacts: [
      {
        artifactId: 'artifact-doc-001',
        name: 'requirement-spec.md',
        mediaType: 'text/markdown',
        sizeLabel: '42 KB',
      },
    ],
    events: [
      {
        eventId: 'event-doc-001',
        occurredAt: '2026-08-04T09:18:00+08:00',
        message: '任务已提交到生成队列。',
        status: 'queued',
      },
      {
        eventId: 'event-doc-002',
        occurredAt: '2026-08-04T09:19:00+08:00',
        message: '生成线程已开始整理需求草稿。',
        status: 'running',
      },
      {
        eventId: 'event-doc-003',
        occurredAt: '2026-08-04T09:24:00+08:00',
        message: '规格文档生成完成。',
        status: 'succeeded',
      },
    ],
  },
  {
    taskId: 'gen-code-20260804-002',
    title: 'AXI-Lite 寄存器骨架代码生成',
    kind: 'code',
    sourceFeature: '架构设计',
    status: 'running',
    progress: 64,
    inputSummary: '根据模块接口定义生成寄存器映射和 RTL 骨架。',
    createdAt: '2026-08-04T10:02:00+08:00',
    updatedAt: '2026-08-04T10:12:00+08:00',
    startedAt: '2026-08-04T10:03:00+08:00',
    completedAt: null,
    agentThreadId: 'thread-code-axi-lite-002',
    artifacts: [],
    events: [
      {
        eventId: 'event-code-001',
        occurredAt: '2026-08-04T10:02:00+08:00',
        message: '任务已提交，等待代码生成线程。',
        status: 'queued',
      },
      {
        eventId: 'event-code-002',
        occurredAt: '2026-08-04T10:03:00+08:00',
        message: '正在分析接口字段与寄存器约束。',
        status: 'running',
      },
    ],
  },
  {
    taskId: 'gen-arch-20260804-003',
    title: '数据通路架构说明生成',
    kind: 'architecture',
    sourceFeature: '架构设计',
    status: 'queued',
    progress: 8,
    inputSummary: '根据模块连接关系生成系统级数据通路说明。',
    createdAt: '2026-08-04T10:16:00+08:00',
    updatedAt: '2026-08-04T10:16:00+08:00',
    startedAt: null,
    completedAt: null,
    agentThreadId: null,
    artifacts: [],
    events: [
      {
        eventId: 'event-arch-001',
        occurredAt: '2026-08-04T10:16:00+08:00',
        message: '任务已提交，等待调度。',
        status: 'queued',
      },
    ],
  },
  {
    taskId: 'gen-req-20260803-004',
    title: '接口约束补充建议',
    kind: 'requirement',
    sourceFeature: '模块需求设计',
    status: 'failed',
    progress: 72,
    inputSummary: '分析接口信号列表，生成缺失约束补充建议。',
    createdAt: '2026-08-03T17:42:00+08:00',
    updatedAt: '2026-08-03T17:48:00+08:00',
    startedAt: '2026-08-03T17:43:00+08:00',
    completedAt: '2026-08-03T17:48:00+08:00',
    agentThreadId: 'thread-req-signal-004',
    errorMessage: '后续将接入真实 agent 后返回具体失败原因。',
    artifacts: [],
    events: [
      {
        eventId: 'event-req-001',
        occurredAt: '2026-08-03T17:42:00+08:00',
        message: '任务已提交。',
        status: 'queued',
      },
      {
        eventId: 'event-req-002',
        occurredAt: '2026-08-03T17:43:00+08:00',
        message: '正在检查接口约束字段。',
        status: 'running',
      },
      {
        eventId: 'event-req-003',
        occurredAt: '2026-08-03T17:48:00+08:00',
        message: '任务执行失败。',
        status: 'failed',
      },
    ],
  },
  {
    taskId: 'gen-doc-20260803-005',
    title: '验证计划章节生成',
    kind: 'document',
    sourceFeature: '文档生成',
    status: 'canceled',
    progress: 28,
    inputSummary: '根据验证场景草稿生成验证计划章节。',
    createdAt: '2026-08-03T15:10:00+08:00',
    updatedAt: '2026-08-03T15:15:00+08:00',
    startedAt: '2026-08-03T15:12:00+08:00',
    completedAt: '2026-08-03T15:15:00+08:00',
    agentThreadId: 'thread-doc-verify-005',
    artifacts: [],
    events: [
      {
        eventId: 'event-cancel-001',
        occurredAt: '2026-08-03T15:10:00+08:00',
        message: '任务已提交。',
        status: 'queued',
      },
      {
        eventId: 'event-cancel-002',
        occurredAt: '2026-08-03T15:15:00+08:00',
        message: '任务已取消。',
        status: 'canceled',
      },
    ],
  },
]

export const useGenerationTaskStore = defineStore('generationTasks', () => {
  const tasks = ref<GenerationTask[]>(mockGenerationTasks)
  const filters = ref<GenerationTaskListFilters>({
    kind: 'all',
    status: 'all',
    searchText: '',
  })
  const selectedTaskId = ref<string>(mockGenerationTasks[0]?.taskId ?? '')
  const lastRefreshedAt = ref<string>(new Date().toISOString())

  const filteredTasks = computed(() => {
    const normalizedSearchText = filters.value.searchText.trim().toLowerCase()

    return tasks.value.filter((task) => {
      const matchesKind = filters.value.kind === 'all' || task.kind === filters.value.kind
      const matchesStatus = filters.value.status === 'all' || task.status === filters.value.status
      const matchesSearch =
        !normalizedSearchText ||
        [task.taskId, task.title, task.sourceFeature, task.inputSummary]
          .join(' ')
          .toLowerCase()
          .includes(normalizedSearchText)

      return matchesKind && matchesStatus && matchesSearch
    })
  })

  const selectedTask = computed(
    () => tasks.value.find((task) => task.taskId === selectedTaskId.value) ?? filteredTasks.value[0] ?? null,
  )

  const summary = computed(() => ({
    all: tasks.value.length,
    active: tasks.value.filter((task) => task.status === 'queued' || task.status === 'running').length,
    succeeded: tasks.value.filter((task) => task.status === 'succeeded').length,
    failed: tasks.value.filter((task) => task.status === 'failed').length,
    canceled: tasks.value.filter((task) => task.status === 'canceled').length,
  }))

  function setKindFilter(kind: GenerationTaskKindFilter) {
    filters.value.kind = kind
  }

  function setStatusFilter(status: GenerationTaskStatusFilter) {
    filters.value.status = status
  }

  function setSearchText(searchText: string) {
    filters.value.searchText = searchText
  }

  function selectTask(taskId: string) {
    selectedTaskId.value = taskId
  }

  function refreshMockTasks() {
    lastRefreshedAt.value = new Date().toISOString()
  }

  return {
    filteredTasks,
    filters,
    lastRefreshedAt,
    refreshMockTasks,
    selectTask,
    selectedTask,
    selectedTaskId,
    setKindFilter,
    setSearchText,
    setStatusFilter,
    summary,
    tasks,
  }
})
