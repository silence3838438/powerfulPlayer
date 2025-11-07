import { createRouter, createWebHashHistory } from 'vue-router'
import PlayerView from '@/views/player.vue' // 音视频播放页面

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      redirect: '/player'
    },
    {
      path: '/player',
      name: 'player',
      component: PlayerView,
    },
    // 兼容旧路径
    {
      path: '/plugin-demo',
      redirect: '/player'
    }
  ],
})

export default router
