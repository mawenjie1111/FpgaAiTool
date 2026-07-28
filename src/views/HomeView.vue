<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

import { loadStarterMetrics, loadWorkflowSteps } from '../api/starter'
import StatusCard from '../components/StatusCard.vue'
import type { StarterMetric, WorkflowStep } from '../types/starter'

const metrics = ref<StarterMetric[]>([])
const workflowSteps = ref<WorkflowStep[]>([])
const focusPoints = [
  {
    title: '统一字段采集',
    detail: '按照模块信息、接口与参数、行为说明、验证要求等章节逐步整理需求。',
  },
  {
    title: '沉淀规范输入',
    detail: '把零散描述转换成可复用、可审查、可继续生成的结构化草稿。',
  },
  {
    title: '为生成做准备',
    detail: '当前先完成需求录入和标准化，后续再接文档输出与 HDL 生成能力。',
  },
]

onMounted(async () => {
  metrics.value = await loadStarterMetrics()
  workflowSteps.value = await loadWorkflowSteps()
})
</script>

<template>
  <section class="home-view">
    <section class="hero-panel">
      <div class="hero-copy">
        <p class="eyebrow">FPGA 需求生成助手</p>
        <h2>先把需求说清楚，再把规范和代码生成做稳。</h2>
        <p>
          这个网页用于把模块目标、接口约束、行为说明和验证要求整理成统一的 FPGA
          需求草稿，作为后续规范文档、模板生成和代码生成的标准输入。
        </p>

        <div class="hero-actions">
          <RouterLink to="/workbench">
            <el-button size="large" type="primary">进入需求工作台</el-button>
          </RouterLink>
          <el-tag round size="large" type="warning">当前聚焦：需求建模与草稿整理</el-tag>
        </div>
      </div>

      <div class="hero-grid">
        <StatusCard
          v-for="metric in metrics"
          :key="metric.label"
          :hint="metric.hint"
          :label="metric.label"
          :value="metric.value"
        />
      </div>
    </section>

    <section class="content-grid">
      <el-card class="content-card" shadow="never">
        <template #header>
          <div class="card-heading">你现在可以做什么</div>
        </template>

        <p class="stack-summary">先把需求录入做扎实，后续的规范输出和代码生成才能更稳定。</p>
        <ul class="step-list">
          <li v-for="item in focusPoints" :key="item.title" class="step-item">
            <strong>{{ item.title }}</strong>
            <span>{{ item.detail }}</span>
          </li>
        </ul>
      </el-card>

      <el-card class="content-card" shadow="never">
        <template #header>
          <div class="card-heading">推荐使用流程</div>
        </template>

        <ul class="step-list">
          <li v-for="step in workflowSteps" :key="step.step" class="step-item">
            <span class="step-chip">{{ step.step }}</span>
            <strong>{{ step.title }}</strong>
            <span>{{ step.detail }}</span>
          </li>
        </ul>
      </el-card>
    </section>
  </section>
</template>
