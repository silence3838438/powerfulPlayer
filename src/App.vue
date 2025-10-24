<template>
  <div class="common-layout">
    <el-container>
      <el-header :style="{ background: headerBackgroundColor }">
        <Header></Header>
      </el-header>
      <el-container>
        <el-main>
          <RouterView />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>
<script setup>
import { RouterView, useRoute } from 'vue-router'
import { computed } from 'vue'
import Header from '@/components/header/index.vue'

const route = useRoute()

// 根据当前路由设置header背景色
const headerBackgroundColor = computed(() => {
  if (route.path === '/product') {
    return 'rgba(111, 186, 69, 0.8)'
  }
  if (route.path === '/science') {
    return 'rgba(111, 186, 69, 0.8)'
  }
  if (route.path === '/factory') {
    return 'rgba(111, 186, 69, 0.8)'
  }
  if (route.path === '/about') {
    return 'rgba(111, 186, 69, 0.8)'
  }
  // return 'transparent' // 首页背景透明
  return 'rgba(129, 135, 137, 0.3)'
})
</script>

<style scoped lang="scss">
* {
  margin: 0;
  padding: 0;
}

body, html {
  background-color: transparent;
  /* 禁用文字大小调整但不影响滚动 */
  -webkit-text-size-adjust: 100%;
  /* iOS 优化滚动性能 */
  -webkit-overflow-scrolling: touch;
  /* 确保滚动流畅 */
  overscroll-behavior-y: contain;
}

#app {
  background-color: transparent;
  /* iOS 滚动优化 */
  -webkit-overflow-scrolling: touch;
}


@media only screen and (max-width: 1200px) {
  .header {
    padding: .2rem .3rem;
  }
}

.common-layout {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  bottom: 0;
  overflow-x: hidden;
}

.el-main {
  background-color: transparent;
  color: #333;
  text-align: center;
  padding: 0;
  overflow-y: auto;
  overflow-x: hidden;
  height: calc(100vh);
  /* iOS 滚动优化 */
  -webkit-overflow-scrolling: touch;
  /* 防止滚动卡顿 */
  will-change: scroll-position;
}

.el-container {
  position: relative;
  height: 100vh;
  overflow-x: hidden;
}

  .el-header {
    height: 60px;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    color: #333;
    text-align: center;
    z-index: 1003; /* 提高z-index，确保在轮播图之上 */
    margin: 0;
    padding: 0;
    transition: all .6s;
    background: transparent; /* 确保header背景透明 */
  }

</style>
