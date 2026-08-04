<script setup lang="ts">
import FeaturePlaceholder from '../components/FeaturePlaceholder.vue'
</script>

<template>
  <FeaturePlaceholder
    status-label="功能预留"
    title="设置"
    summary="这里将用于管理后端服务、默认生成偏好、文档格式和项目级配置。"
    :points="[
      '配置 API 服务地址和连接状态检查。',
      '设置默认 HDL、文档格式和生成偏好。',
      '预留后续项目模板与工作区偏好配置。',
    ]"
    :action="{ label: '检测服务状态', message: '设置功能暂未实现，入口已预留。' }"
  />
</template>
