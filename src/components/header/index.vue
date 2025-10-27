<template>
    <div class="main flex align-cneter">
        <el-menu :default-active="activeIndex" text-color="#fff" active-text-color="#fff" mode="horizontal"
            :ellipsis="false" @select="handleSelect">
            <el-menu-item index="0" class="logo-menu-item">
                <img style="width: 80px" :src="logoUrl" alt="logo" />
            </el-menu-item>
            <template v-for="(menu, i) in data.menu" :key="i">
                <el-menu-item :index="menu.index" v-if="!menu.sub?.length" :title="menu.title">
                    <template #title>
                        {{ menu.title }}
                    </template>
                </el-menu-item>
                <el-sub-menu :index="menu.index" v-else>
                    <template #title>
                        {{ menu.title }}
                    </template>
                    <el-menu-item :index="item.index" v-for="(item, m) in menu.sub" :key="m"
                        active-text-color="#16af4f">
                        {{ item.title }}
                    </el-menu-item>
                </el-sub-menu>
            </template>
        </el-menu>
    </div>
</template>

<script setup>
import { reactive, ref, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getImageUrl } from '@/constants'

const logoUrl = getImageUrl('home-top-logo.png')

const router = useRouter()
const route = useRoute()

const data = reactive({
    menu: [
        { index: '1', title: '首页' },
        { index: '2', title: '产品' },
        { index: '3', title: '工厂' },
        { index: '4', title: '大成科普' },
        { index: '5', title: '关于我们' }
    ]
})
const activeIndex = ref('1')

// 根据当前路由设置activeIndex
const setActiveIndexFromRoute = () => {
    const path = route.path
    console.log('当前路由路径:', path)
    
    switch(path) {
        case '/':
            activeIndex.value = '1'
            break
        case '/product':
            activeIndex.value = '2'
            break
        case '/factory':
            activeIndex.value = '3'
            break
        case '/science':
            activeIndex.value = '4'
            break
        case '/about':
            activeIndex.value = '5'
            break
        default:
            // 如果是其他路径，保持当前activeIndex
            break
    }
    
    console.log('设置activeIndex为:', activeIndex.value)
}

// 监听路由变化
watch(() => route.path, () => {
    setActiveIndexFromRoute()
}, { immediate: true })

// 组件挂载时设置activeIndex
onMounted(() => {
    setActiveIndexFromRoute()
})

const handleSelect = (key, keyPath) => {
    if (key !== '0') {
        activeIndex.value = key
    }
    
    switch(key) {
        case '1':
            router.push('/')
            break
        case '2':
            router.push('/product')
            break
        case '3':
            router.push('/factory')
            break
        case '4':
            router.push('/science')
            break
        case '5':
            router.push('/about')
            break
        default:
            break
    }
}
</script>

<style lang="scss">
// 引入独立的 header 样式文件
@use '@/assets/styles/header.scss';
</style>
