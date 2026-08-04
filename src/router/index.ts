import { createRouter, createWebHistory } from 'vue-router'

import ArchitectureDesignView from '../views/ArchitectureDesignView.vue'
import DocumentGenerationView from '../views/DocumentGenerationView.vue'
import ModuleRequirementDesignView from '../views/ModuleRequirementDesignView.vue'
import ProjectOverviewView from '../views/ProjectOverviewView.vue'
import SettingsView from '../views/SettingsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/overview',
    },
    {
      path: '/overview',
      name: 'project-overview',
      component: ProjectOverviewView,
    },
    {
      path: '/architecture',
      name: 'architecture-design',
      component: ArchitectureDesignView,
    },
    {
      path: '/requirements',
      name: 'module-requirement-design',
      component: ModuleRequirementDesignView,
    },
    {
      path: '/workbench',
      redirect: '/requirements',
    },
    {
      path: '/documents',
      name: 'document-generation',
      component: DocumentGenerationView,
    },
    {
      path: '/settings',
      name: 'settings',
      component: SettingsView,
    },
  ],
})

export default router
