import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/home.vue' // 首页
import ProductView from '@/views/product.vue' // 产品页面
import ScienceView from '@/views/science.vue' // 大成科普页面
import FactoryView from '@/views/factory.vue' // 工厂页面
import AboutUsView from '@/views/aboutUs.vue' // 关于我们页面
import FooterView from '@/components/footer/index.vue' // 页脚组件
import ApiDemoView from '@/views/ApiDemo.vue' // API演示页面

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/product',
      name: 'product',
      component: ProductView,
    },
    {
      path: '/science',
      name: 'science',
      component: ScienceView,
    },
    {
      path: '/factory',
      name: 'factory',
      component: FactoryView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutUsView,
    },
    {
      path: '/footer',
      name: 'footer',
      component: FooterView,
    },
    {
      path: '/api-demo',
      name: 'api-demo',
      component: ApiDemoView,
    }
  ],
})

export default router
