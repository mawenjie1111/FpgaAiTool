<script setup lang="ts">
import RequirementWorkbenchView from './RequirementWorkbenchView.vue'
</script>

<template>
  <section class="module-requirement-view">
    <div class="workspace-page-heading">
      <p class="eyebrow">模块需求设计</p>
      <h2>FPGA 模块需求工作台</h2>
      <p>在系统工作区中继续维护模块需求草稿，支持保存、加载、校验、预览和导出。</p>
    </div>

    <RequirementWorkbenchView />
  </section>
</template>
