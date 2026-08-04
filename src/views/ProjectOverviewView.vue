<script setup lang="ts">
const overviewCards = [
  {
    label: '当前阶段',
    value: '工作区搭建',
    detail: '系统正在从单一需求工作台扩展为多功能设计工作区。',
  },
  {
    label: '已接入功能',
    value: '模块需求设计',
    detail: 'FPGA 模块需求草稿、保存、校验、预览和导出能力保持可用。',
  },
  {
    label: '预留功能',
    value: '3 个',
    detail: '架构设计、文档生成和设置已建立入口，业务逻辑后续接入。',
  },
]
</script>

<template>
  <section class="overview-view">
    <div class="workspace-page-heading">
      <p class="eyebrow">项目概览</p>
      <h2>FPGA 设计辅助系统工作区</h2>
      <p>这里汇总项目级状态，并作为架构设计、模块需求设计和文档生成等功能的入口。</p>
    </div>

    <div class="overview-card-grid">
      <el-card v-for="card in overviewCards" :key="card.label" class="content-card" shadow="never">
        <p class="status-card__label">{{ card.label }}</p>
        <p class="status-card__value">{{ card.value }}</p>
        <p class="status-card__hint">{{ card.detail }}</p>
      </el-card>
    </div>

    <el-card class="content-card" shadow="never">
      <template #header>
        <div class="card-heading">当前可用流程</div>
      </template>

      <ul class="step-list">
        <li class="step-item">
          <strong>模块需求设计</strong>
          <span>继续使用现有 FPGA 需求工作台填写草稿、校验内容、预览规范并导出 Markdown 文档。</span>
        </li>
        <li class="step-item">
          <strong>架构设计</strong>
          <span>入口已预留，后续用于系统模块划分、连接关系、时钟域和约束策略。</span>
        </li>
        <li class="step-item">
          <strong>文档生成</strong>
          <span>入口已预留，后续用于整合架构、模块需求和验证计划生成项目级交付文档。</span>
        </li>
      </ul>
    </el-card>
  </section>
</template>
