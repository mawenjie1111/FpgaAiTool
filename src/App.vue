<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'

import { useAppStore } from './stores/app'

const route = useRoute()
const appStore = useAppStore()

const currentViewLabel = computed(() => {
  if (route.name === 'home') {
    return '产品概览'
  }

  if (route.name === 'requirement-workbench') {
    return '需求工作台'
  }

  return String(route.name ?? '页面')
})
</script>

<template>
  <el-container class="app-shell">
    <el-header class="shell-header">
      <div class="shell-brand">
        <p class="shell-kicker">需求规范建模</p>
        <div>
          <h1>{{ appStore.title }}</h1>
          <p>{{ appStore.subtitle }}</p>
        </div>
      </div>

      <div class="shell-actions">
        <nav class="shell-nav" aria-label="主导航">
          <RouterLink class="nav-link" to="/">产品概览</RouterLink>
          <RouterLink class="nav-link" to="/workbench">需求工作台</RouterLink>
        </nav>
        <el-tag effect="dark" round type="success">{{ currentViewLabel }}</el-tag>
      </div>
    </el-header>

    <el-main class="shell-main">
      <RouterView />
    </el-main>
  </el-container>
</template>
