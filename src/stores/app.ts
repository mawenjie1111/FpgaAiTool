import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const title = ref('FPGA 需求规范工作台')
  const subtitle = ref(
    '通过表单化配置整理模块需求，沉淀统一规范输入，并为后续文档与代码生成做好准备。',
  )

  return {
    title,
    subtitle,
  }
})
