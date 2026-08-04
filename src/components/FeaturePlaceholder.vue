<script setup lang="ts">
import { ElMessage } from 'element-plus'

interface PlaceholderAction {
  label: string
  message: string
}

defineProps<{
  title: string
  summary: string
  statusLabel: string
  points: string[]
  action?: PlaceholderAction
}>()

function handleAction(action: PlaceholderAction) {
  ElMessage.info(action.message)
}
</script>

<template>
  <section class="feature-placeholder">
    <div class="feature-placeholder__header">
      <div>
        <p class="eyebrow">{{ statusLabel }}</p>
        <h2>{{ title }}</h2>
        <p>{{ summary }}</p>
      </div>

      <el-button v-if="action" type="primary" plain @click="handleAction(action)">
        {{ action.label }}
      </el-button>
    </div>

    <ul class="placeholder-point-list">
      <li v-for="point in points" :key="point">
        <span></span>
        <p>{{ point }}</p>
      </li>
    </ul>
  </section>
</template>
