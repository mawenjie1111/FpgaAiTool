<script setup lang="ts">
import FeaturePlaceholder from '../components/FeaturePlaceholder.vue'
</script>

<template>
  <FeaturePlaceholder
    status-label="功能预留"
    title="架构设计"
    summary="这里将用于描述系统模块划分、接口拓扑、时钟复位策略和关键约束。"
    :points="[
      '建立系统级模块树和模块边界。',
      '整理模块之间的数据流、控制流和接口关系。',
      '记录时钟域、复位策略和架构级约束。',
    ]"
    :action="{ label: '新建架构草稿', message: '架构设计功能暂未实现，入口已预留。' }"
  />
</template>
