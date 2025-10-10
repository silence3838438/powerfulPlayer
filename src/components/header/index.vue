<template>
    <div class="main flex align-cneter">
        <el-menu :default-active="activeIndex" text-color="#fff" active-text-color="#fff" mode="horizontal"
            :ellipsis="false" @select="handleSelect">
            <el-menu-item index="0" class="logo-menu-item">
                <img style="width: 60px" src="@/static/home-top-logo.png" alt="logo" />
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
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const data = reactive({
    menu: [
        { index: '1', title: '首页' },
        { index: '2', title: '产品' },
        { index: '3', title: '工厂' },
        { index: '4', title: '大成科普' },
        { index: '5', title: '关于华大康成' }
    ]
})
const activeIndex = ref('1')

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
    height: 100%;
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
    height: 100%;
    background: transparent !important;
}



.el-menu--horizontal .el-menu-item:not(.is-disabled):focus,
.el-menu--horizontal .el-menu-item:not(.is-disabled):hover {
    background-color: transparent !important;
}

.el-menu--horizontal .el-menu-item {
    padding: 0 1.5rem;
}

.el-menu--horizontal .el-menu-item.is-active {
    color: #fff !important;
}

.el-menu--horizontal .el-sub-menu .el-sub-menu__title {
    padding: 0 0.5rem;
}

.el-menu--horizontal .el-sub-menu .el-sub-menu__title.is-active {
    color: #fff !important;
}

.el-menu--horizontal .el-menu-item:last-child {
    margin-right: 2rem;
}

.el-menu--horizontal.el-menu {
    border-bottom: none !important;
}

.logo-menu-item {
    margin-left: 2rem !important;
    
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
        padding: 0 0.6rem;
    }
    
    .el-menu--horizontal .el-menu-item.is-active {
        color: #fff !important;
    }
    
    .el-menu--horizontal .el-sub-menu .el-sub-menu__title {
        padding: 0 0.4rem;
    }
    
    .el-menu--horizontal .el-sub-menu .el-sub-menu__title.is-active {
        color: #fff !important;
    }
    
    .el-menu--horizontal .el-menu-item:last-child {
        margin-right: 1.5rem;
    }
    
    .logo-menu-item {
        margin-left: 0.3rem !important;
    }
}

@media (max-width: 480px) {
    .el-menu--horizontal .el-menu-item {
        padding: 0 0.3rem;
    }
    
    .el-menu--horizontal .el-menu-item.is-active {
        color: #fff !important;
    }
    
    .el-menu--horizontal .el-sub-menu .el-sub-menu__title {
        padding: 0 0.25rem;
    }
    
    .el-menu--horizontal .el-sub-menu .el-sub-menu__title.is-active {
        color: #fff !important;
    }
    
    .el-menu--horizontal .el-menu-item:last-child {
        margin-right: 1rem;
    }
    
    .logo-menu-item {
        margin-left: 0.2rem;
    }
}
</style>
