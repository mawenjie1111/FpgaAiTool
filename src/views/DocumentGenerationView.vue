<script setup lang="ts">
import FeaturePlaceholder from '../components/FeaturePlaceholder.vue'
</script>

<template>
  <FeaturePlaceholder
    status-label="功能预留"
    title="文档生成"
    summary="这里将用于汇总架构设计、模块需求和验证计划，生成项目级交付文档。"
    :points="[
      '配置需求规格、架构说明和验证计划等文档模板。',
      '汇总不同功能模块产生的结构化内容。',
      '管理文档生成任务和导出结果。',
    ]"
    :action="{ label: '配置文档模板', message: '文档生成功能暂未实现，入口已预留。' }"
  />
</template>
