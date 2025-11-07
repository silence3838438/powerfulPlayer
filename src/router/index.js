import { createRouter, createWebHashHistory } from 'vue-router'
import ScienceView from '@/views/science.vue' // 大成科普页面
import PluginDemoView from '@/views/plugin-demo.vue' // 插件演示页面

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      redirect: '/plugin-demo'
    },
    {
      path: '/science',
      name: 'science',
      component: ScienceView,
    },
    {
      path: '/plugin-demo',
      name: 'plugin-demo',
      component: PluginDemoView,
    }
  ],
})

export default router
