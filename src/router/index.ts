import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import RequirementWorkbenchView from '../views/RequirementWorkbenchView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/workbench',
      name: 'requirement-workbench',
      component: RequirementWorkbenchView,
    },
  ],
})

export default router
