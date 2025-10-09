import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import en from 'element-plus/dist/locale/en.mjs'
export const useStore = defineStore('store', () => {
  const language = ref('zh-cn') // 语言
  const locale = computed(() => (language.value === 'zh-cn' ? zhCn : en))

  return { language, locale }
})
