<script setup lang="ts">
import {
  Connection,
  DataBoard,
  Document,
  Files,
  Menu as MenuIcon,
  Setting,
  Tickets,
} from '@element-plus/icons-vue'
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()

const navigationItems = [
  {
    label: '项目概览',
    description: '项目状态与近期活动',
    to: '/overview',
    routeNames: ['project-overview'],
    icon: DataBoard,
  },
  {
    label: '架构设计',
    description: '系统结构与接口关系',
    to: '/architecture',
    routeNames: ['architecture-design'],
    icon: Connection,
  },
  {
    label: '模块需求设计',
    description: 'FPGA 模块需求草稿',
    to: '/requirements',
    routeNames: ['module-requirement-design'],
    icon: Files,
  },
  {
    label: '文档生成',
    description: '项目级交付文档',
    to: '/documents',
    routeNames: ['document-generation'],
    icon: Document,
  },
  {
    label: '生成列表',
    description: '生成任务队列与记录',
    to: '/generation-tasks',
    routeNames: ['generation-task-list'],
    icon: Tickets,
  },
  {
    label: '设置',
    description: '工具偏好与服务配置',
    to: '/settings',
    routeNames: ['settings'],
    icon: Setting,
  },
] as const

const activeNavigationItem = computed(
  () => navigationItems.find((item) => item.routeNames.includes(String(route.name))) ?? navigationItems[0],
)

function isNavigationItemActive(item: (typeof navigationItems)[number]): boolean {
  return item.routeNames.includes(String(route.name))
}
</script>

<template>
  <el-container class="app-shell">
    <el-aside class="workspace-sidebar" width="280px">
      <div class="workspace-brand">
        <div class="workspace-brand__mark">
          <el-icon><MenuIcon /></el-icon>
        </div>
        <div>
          <p>FPGA 设计辅助系统</p>
          <h1>设计工作区</h1>
        </div>
      </div>

      <nav class="workspace-nav" aria-label="系统功能导航">
        <RouterLink
          v-for="item in navigationItems"
          :key="item.to"
          :class="['workspace-nav-link', { 'is-active': isNavigationItemActive(item) }]"
          :to="item.to"
        >
          <span class="workspace-nav-link__icon">
            <el-icon><component :is="item.icon" /></el-icon>
          </span>
          <span class="workspace-nav-link__copy">
            <strong>{{ item.label }}</strong>
            <small>{{ item.description }}</small>
          </span>
        </RouterLink>
      </nav>
    </el-aside>

    <el-container class="workspace-container">
      <el-header class="workspace-header">
        <div>
          <p class="workspace-kicker">当前功能</p>
          <h2>{{ activeNavigationItem.label }}</h2>
        </div>
        <el-tag effect="dark" round type="success">{{ activeNavigationItem.description }}</el-tag>
      </el-header>

      <el-main class="workspace-main">
        <RouterView />
      </el-main>
    </el-container>
  </el-container>
</template>
