import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

// 检测是否为移动设备
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)

// 只在桌面端添加缩放拦截（移动端完全不添加事件监听器）
if (!isMobile) {
  // 禁用触摸板和鼠标滚轮缩放（桌面端）
  document.addEventListener('wheel', function (e) {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault()
    }
  }, { passive: false })

  // 禁用键盘缩放（Ctrl/Cmd + +/-）
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '=' || e.key === '0')) {
      e.preventDefault()
    }
  })
}

// 在开发环境中引入API测试功能
if (import.meta.env.DEV) {
  import('./api/test.js').then(module => {
    console.log('API测试功能已加载，可在控制台使用 window.testApi 进行测试')
  })
}

const app = createApp(App)

app.use(createPinia())
app.use(router)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}
app.use(ElementPlus)
app.mount('#app')
