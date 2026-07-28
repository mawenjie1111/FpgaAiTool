<script setup lang="ts">
defineProps<{
  label: string
  value: string
  hint: string
}>()
</script>

<template>
  <el-card class="status-card" shadow="never">
    <p class="status-card__label">{{ label }}</p>
    <p class="status-card__value">{{ value }}</p>
    <p class="status-card__hint">{{ hint }}</p>
  </el-card>
</template>
