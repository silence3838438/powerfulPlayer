<template>
	<main class="home-container">
		<!-- 轮播图区域 -->
		<div class="carousel-view">
			<el-carousel 
				height="100vh" 
				indicator-position="inside" 
				arrow="never"
			>
				<el-carousel-item 
					v-for="banner in data.sections[0].items" 
					:key="banner.id"
					class="carousel-item"
				>
					<el-image 
						class="carousel-image"
						:src="banner.src" 
						fit="cover" 
					/>
				</el-carousel-item>
			</el-carousel>
		</div>

		<!-- 产品展示区 -->
		<div 
			:class="[data.sections[1].className, 'animate-on-scroll']"
			:style="{ backgroundImage: `url(${data.sections[1].backgroundImage})` }"
		></div>

		<!-- 适用人群区域 -->
		<div :class="data.sections[2].className">
			<!-- 标题区 -->
			<div class="section-header top-people animate-on-scroll">
				<div class="header-content">
					<span class="title">{{ data.sections[2].title }}</span>
					<span class="description description-text">{{ data.sections[2].subtitle }}</span>
				</div>
			</div>

		<!-- 人群分类卡片 -->
		<div class="people-category-wrapper animate-on-scroll">
			<div class="people-category">
				<div 
					v-for="(category, index) in data.sections[2].items" 
					:key="category.id" 
					class="category-item"
					:class="{ 'category-item-clicked': data.clickedIndex === index }"
					:style="{ backgroundImage: `url(${category.image})` }"
					@click="handleCategoryClick(index)"
				>
					<div class="category-title-overlay">
						<div class="category-title-chinese">{{ category.title }}</div>
						<div class="category-title-english">{{ category.titleEn }}</div>
					</div>
				</div>
			</div>
		</div>

			<!-- 沙滩场景图 -->
			<div 
				:class="[data.sections[3].className, 'animate-on-scroll']"
				:style="{ backgroundImage: `url(${data.sections[3].backgroundImage})` }"
			></div>

			<!-- 健康分类区域 -->
			<div :class="[data.sections[4].className, 'animate-on-scroll']">
				<!-- 健康区标题 -->
				<div class="section-header healthy-top-people">
					<div class="header-content">
						<span class="title">{{ data.sections[4].title }}</span>
						<span class="description">{{ data.sections[4].subtitle }}</span>
					</div>
					<div class="arrow-buttons">
						<img :src="data.sections[4].leftArrow" alt="左箭头" class="arrow-left" />
						<img :src="data.sections[4].rightArrow" alt="右箭头" class="arrow-right" @click="nextHealthy" />
					</div>
				</div>

				<!-- 健康分类卡片 -->
				<div class="healthy-category animate-on-scroll">
					<div 
						v-for="(category, index) in data.sections[4].items" 
						:key="category.id" 
						class="healthy-item" 
						:class="{ active: data.selectedHealthyIndex === index }" 
						@click="selectHealthy(index)"
					>
						<div class="healthy-content">
							<img :src="category.image" :alt="category.title" class="healthy-image" />
							<div class="healthy-text">
								<div class="healthy-title">{{ category.title }}</div>
								<div class="healthy-subtitle">{{ category.subTitle }}</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- 页脚 -->
		<div class="home-footer">
			<Footer :isFixed="false" />
		</div>
	</main>
</template>

<script setup>
import { reactive, onMounted, onBeforeUnmount } from 'vue'
import Footer from '@/components/footer/index.vue'
import { getImageUrl } from '@/constants'

// ============ 统一数据管理 ============
const data = reactive({
	// 页面内容区块（统一格式，便于API返回）
	sections: [
		// 1. 轮播图区块
		{
			type: 'carousel',
			className: '',
			title: '',
			subtitle: '',
			backgroundImage: '',
			items: [
				{ id: 1, src: getImageUrl('homeBanner1.jpg'), alt: '轮播图1' },
				{ id: 2, src: getImageUrl('homeBanner2.jpg'), alt: '轮播图2' }
			],
			icons: [],
			leftArrow: '',
			rightArrow: ''
		},
		// 2. 产品展示图
		{
			type: 'imageBanner',
			className: 'home-part',
			title: '',
			subtitle: '',
			backgroundImage: getImageUrl('home1.png'),
			items: [],
			icons: [],
			leftArrow: '',
			rightArrow: ''
		},
		// 3. 适用人群区块
		{
			type: 'peopleCategory',
			className: 'applicable-population',
			title: '适用人群',
			subtitle: '口感清新、居家必备，老人孩子都爱喝',
			backgroundImage: '',
			items: [
				{ id: 1, image: getImageUrl('home-people1.png'), title: '儿童', titleEn: 'Children' },
				{ id: 2, image: getImageUrl('home-people2.png'), title: '成年人', titleEn: 'Adult' },
				{ id: 3, image: getImageUrl('home-people3.png'), title: '老年人', titleEn: 'Old People' },
				{ id: 4, image: getImageUrl('home-people4.png'), title: '孕妇', titleEn: 'Pregnant' }
			],
			icons: [],
			leftArrow: '',
			rightArrow: ''
		},
		// 4. 沙滩场景图
		{
			type: 'imageBanner',
			className: 'beach-view',
			title: '',
			subtitle: '',
			backgroundImage: getImageUrl('home2.png'),
			items: [],
			icons: [],
			leftArrow: '',
			rightArrow: ''
		},
		// 5. 健康场景分类
		{
			type: 'healthyCategory',
			className: 'healthy-view',
			title: '随时随D 健康加D',
			subtitle: '每天喝一杯，补充维生素D，变得超享受',
			backgroundImage: '',
			items: [
				{ id: 1, image: getImageUrl('home-family.png'), title: '居家生活', subTitle: 'Home Life' },
				{ id: 2, image: getImageUrl('home-study.png'), title: '学习工作', subTitle: 'Study and Work' },
				{ id: 3, image: getImageUrl('home-healthy.png'), title: '运动健身', subTitle: 'Exercise and Fitness' },
				{ id: 4, image: getImageUrl('home-meetting.png'), title: '商务会议', subTitle: 'Business Conference' }
			],
			icons: [],
			leftArrow: getImageUrl('home-left-arrow.png'),
			rightArrow: getImageUrl('home-green-right-arrow.png')
		}
	],
	
	// 状态管理
	clickedIndex: -1,              // 当前点击的人群分类索引
	selectedHealthyIndex: 0,        // 当前选中的健康分类索引
	clickTimer: null                // 点击效果的定时器
})

// ============ 交互方法 ============
/**
 * 处理人群分类卡片点击
 * 点击后显示放大效果，3秒后恢复
 */
const handleCategoryClick = (index) => {
	data.clickedIndex = index
	
	// 清除之前的定时器
	if (data.clickTimer) {
		clearTimeout(data.clickTimer)
	}
	
	// 3秒后恢复原状
	data.clickTimer = setTimeout(() => {
		data.clickedIndex = -1
		data.clickTimer = null
	}, 3000)
}

/**
 * 切换到下一个健康分类
 */
const nextHealthy = () => {
	if (data.selectedHealthyIndex < data.sections[4].items.length - 1) {
		data.selectedHealthyIndex++
	}
}

/**
 * 直接选择指定的健康分类
 */
const selectHealthy = (index) => {
	data.selectedHealthyIndex = index
}

// ============ 滚动动画 ============
/**
 * 初始化滚动动画观察器
 */
const initScrollAnimation = () => {
	const observerOptions = {
		threshold: 0,
		rootMargin: '0px 0px 150px 0px'  // 提前150px触发动画
	}
	
	const observer = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				entry.target.classList.add('visible')
			}
		})
	}, observerOptions)
	
	// 观察所有需要动画的元素
	const animateElements = document.querySelectorAll('.animate-on-scroll')
	animateElements.forEach(el => observer.observe(el))
}

// ============ 生命周期 ============
onMounted(() => {
	// 初始化滚动动画
	setTimeout(() => {
		initScrollAnimation()
	}, 100)
})

// 组件卸载时清理定时器，防止内存泄漏
onBeforeUnmount(() => {
	if (data.clickTimer) {
		clearTimeout(data.clickTimer)
		data.clickTimer = null
	}
})
</script>

<style lang="scss" scoped>
// 引入独立的首页样式文件
@use '@/assets/styles/home.scss';
</style>
