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
.flex {
    display: flex;
}

.align-cneter {
    align-items: center;
}

.bg-fff {
    background-color: #928F8E;
}



.main {
    width: 100%;
    max-width: 100vw;
    height: 60px; /* 固定高度，与App.vue中的el-header高度一致 */
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1004; /* 确保在轮播图之上 */
    overflow-x: hidden;
    box-sizing: border-box;
    /* 背景色由App.vue动态控制，不在这里设置 */
}

/* 确保Element Plus菜单背景透明 */
.main .el-menu {
    background-color: transparent !important;
    border-bottom: none !important;
    height: 60px !important; /* 确保菜单高度正确 */
    max-width: 100vw !important;
    box-sizing: border-box !important;
}

.main .el-menu--horizontal {
    background-color: transparent !important;
    height: 60px !important; /* 确保水平菜单高度正确 */
    max-width: 100vw !important;
    overflow-x: hidden !important;
    box-sizing: border-box !important;
}

.main .el-menu--horizontal .el-menu-item {
    background-color: transparent !important;
    color: #fff !important;
}

.main .el-menu--horizontal .el-sub-menu {
    background-color: transparent !important;
}

.main .el-menu--horizontal .el-sub-menu .el-sub-menu__title {
    background-color: transparent !important;
    color: #fff !important;
}

/* 确保文字颜色在透明背景下可见 */
.main .el-menu--horizontal .el-menu-item,
.main .el-menu--horizontal .el-sub-menu .el-sub-menu__title {
    color: #fff !important;
    background-color: transparent !important;
}

/* 去掉hover效果 */
.main .el-menu--horizontal .el-menu-item:hover,
.main .el-menu--horizontal .el-sub-menu .el-sub-menu__title:hover {
    color: #fff !important;
    background-color: transparent !important;
}

/* 去掉选中状态的颜色变化 */
.main .el-menu--horizontal .el-menu-item.is-active,
.main .el-menu--horizontal .el-sub-menu .el-sub-menu__title.is-active {
    color: #fff !important;
    background-color: transparent !important;
}

.li18_box {
    border-radius: 50%;
    width: 2rem;
    height: 2rem;
    text-align: center;
    line-height: 2rem;
    margin: 0 .4rem;
    padding: .4rem;
    cursor: pointer;
    color: #fff;
}

.color-primary {
    color: #16af4f;
}

// .line {
//     width: 1px;
//     height: 1rem;
//     background-color: #fff;
// }

.el-menu--horizontal>.el-menu-item:nth-child(1) {
    margin-right: auto;
}

.el-sub-menu * {
    background-color: transparent !important;
}


.el-submenu__title:hover {
    color: #16af4f !important;
}



.el-popper,
.is-pure,
.is-light,
.el-tooltip {
    background-color: rgba(0, 0, 0, .3) !important;
}

.el-menu--horizontal .el-menu .el-menu-item,
.el-menu--horizontal .el-menu .el-sub-menu__title {
    background: transparent !important;

}

.el-menu {
    width: 100%;
    max-width: 100vw;
    height: 100%;
    background: transparent !important;
    box-sizing: border-box;
    overflow-x: hidden;
}



.el-menu--horizontal .el-menu-item:not(.is-disabled):focus,
.el-menu--horizontal .el-menu-item:not(.is-disabled):hover {
    background-color: transparent !important;
}

.el-menu--horizontal .el-menu-item {
    padding: 0 1.6rem;
    font-size: 1.2rem;
}

.el-menu--horizontal .el-menu-item.is-active {
    color: #fff !important;
}

.el-menu--horizontal .el-sub-menu .el-sub-menu__title {
    padding: 0 0.5rem;
    font-size: 1.05rem;
}

.el-menu--horizontal .el-sub-menu .el-sub-menu__title.is-active {
    color: #fff !important;
}

.el-menu--horizontal .el-menu-item:last-child {
    margin-right: 2.5rem;
}

.el-menu--horizontal.el-menu {
    border-bottom: none !important;
}

.logo-menu-item {
    margin-left: 1.5rem !important;
    
    &::before, &::after { 
        display: none !important; 
    }
    &:hover, &.is-active {
        color: #fff !important;
        background-color: transparent !important;
        transform: none !important;
        &::before, &::after { 
            display: none !important; 
        }
    }
}

@media (max-width: 720px) {
    .el-menu--horizontal .el-menu-item {
        padding: 0 0.8rem;
        font-size: 0.88rem;
    }
    
    .el-menu--horizontal .el-menu-item.is-active {
        color: #fff !important;
    }
    
    .el-menu--horizontal .el-sub-menu .el-sub-menu__title {
        padding: 0 0.4rem;
        font-size: 0.85rem;
    }
    
    .el-menu--horizontal .el-sub-menu .el-sub-menu__title.is-active {
        color: #fff !important;
    }
    
    .el-menu--horizontal .el-menu-item:last-child {
        margin-right: 2.5rem;
    }
    
    .logo-menu-item {
        margin-left: 0.3rem !important;
    }
    
    .logo-menu-item img {
        width: 60px !important;
    }
}

@media (max-width: 480px) {
    .el-menu--horizontal .el-menu-item {
        padding: 0 0.5rem;
        font-size: 0.88rem;
    }
    
    .el-menu--horizontal .el-menu-item.is-active {
        color: #fff !important;
    }
    
    .el-menu--horizontal .el-sub-menu .el-sub-menu__title {
        padding: 0 0.25rem;
        font-size: 0.85rem;
    }
    
    .el-menu--horizontal .el-sub-menu .el-sub-menu__title.is-active {
        color: #fff !important;
    }
    
    .el-menu--horizontal .el-menu-item:last-child {
        margin-right: 0.5rem;
    }
    
    .logo-menu-item {
        margin-left: 0.2rem;
    }
    
    .logo-menu-item img {
        width: 60px !important;
    }
}
</style>
