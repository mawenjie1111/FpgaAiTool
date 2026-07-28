import type { StarterMetric, WorkflowStep } from '../types/starter'

const starterMetrics: StarterMetric[] = [
  {
    label: '录入方式',
    value: '配置驱动',
    hint: '围绕字段定义和章节配置，统一收集 FPGA 模块需求。',
  },
  {
    label: '目标产物',
    value: '规范草稿',
    hint: '将页面输入整理成结构化需求文档的前置数据。',
  },
  {
    label: '当前能力',
    value: '可编辑工作台',
    hint: '已经支持章节切换、字段录入、重复项维护、文档预览与导出。',
  },
]

const workflowSteps: WorkflowStep[] = [
  {
    step: '01',
    title: '明确模块范围',
    detail: '收集模块名称、目标平台、时钟复位、信号定义和基础约束等关键信息。',
  },
  {
    step: '02',
    title: '形成需求草稿',
    detail: '把行为说明、验证场景、IP 使用和生成偏好整理成统一的需求结构。',
  },
  {
    step: '03',
    title: '进入后续生成',
    detail: '在稳定草稿基础上衔接文档预览、规范导出和后续代码生成流程。',
  },
]

export async function loadStarterMetrics(): Promise<StarterMetric[]> {
  return Promise.resolve(starterMetrics)
}

export async function loadWorkflowSteps(): Promise<WorkflowStep[]> {
  return Promise.resolve(workflowSteps)
}
