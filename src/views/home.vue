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
					v-for="(banner, index) in data.carouselBanners" 
					:key="index"
					class="carousel-item"
				>
					<el-image 
						class="carousel-image"
						:src="banner" 
						fit="cover" 
					/>
				</el-carousel-item>
			</el-carousel>
		</div>

		<!-- 产品展示区 -->
		<div class="home-part animate-on-scroll" :style="{ backgroundImage: `url(${data.images.home1})` }"></div>

		<!-- 适用人群区域 -->
		<div class="applicable-population">
			<!-- 标题区 -->
			<div class="section-header top-people animate-on-scroll">
				<div class="header-content">
					<span class="title">适用人群</span>
					<span class="description description-text">口感清新、居家必备，老人孩子都爱喝</span>
				</div>
			</div>

		<!-- 人群分类卡片 -->
		<div class="people-category-wrapper animate-on-scroll">
			<div class="people-category">
				<div 
					v-for="(category, index) in data.peopleCategories" 
					:key="index" 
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
			<div class="beach-view animate-on-scroll" :style="{ backgroundImage: `url(${data.images.home2})` }"></div>

			<!-- 健康分类区域 -->
			<div class="healthy-view animate-on-scroll">
				<!-- 健康区标题 -->
				<div class="section-header healthy-top-people">
					<div class="header-content">
						<span class="title">随时随D 健康加D</span>
						<span class="description">每天喝一杯，补充维生素D，变得超享受</span>
					</div>
					<div class="arrow-buttons">
						<img :src="data.images.leftArrow" alt="左箭头" class="arrow-left" />
						<img :src="data.images.rightArrow" alt="右箭头" class="arrow-right" @click="nextHealthy" />
					</div>
				</div>

				<!-- 健康分类卡片 -->
				<div class="healthy-category animate-on-scroll">
					<div 
						v-for="(category, index) in data.healthyCategories" 
						:key="index" 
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
	// 图片资源配置
	images: {
		home1: getImageUrl('home1.png'),
		home2: getImageUrl('home2.png'),
		leftArrow: getImageUrl('home-left-arrow.png'),
		rightArrow: getImageUrl('home-green-right-arrow.png')
	},
	
	// 轮播图数据
	carouselBanners: [
		getImageUrl('homeBanner1.jpg'),
		getImageUrl('homeBanner2.jpg')
	],
	
	// 人群分类数据
	peopleCategories: [
		{
			image: getImageUrl('home-people1.png'),
			title: '儿童',
			titleEn: 'Children'
		},
		{
			image: getImageUrl('home-people2.png'),
			title: '成年人',
			titleEn: 'Adult'
		},
		{
			image: getImageUrl('home-people3.png'),
			title: '老年人',
			titleEn: 'Old People'
		},
		{
			image: getImageUrl('home-people4.png'),
			title: '孕妇',
			titleEn: 'Pregnant'
		}
	],
	
	// 健康场景分类数据
	healthyCategories: [
		{
			image: getImageUrl('home-family.png'),
			title: '居家生活',
			subTitle: 'Home Life'
		},
		{
			image: getImageUrl('home-study.png'),
			title: '学习工作',
			subTitle: 'Study and Work'
		},
		{
			image: getImageUrl('home-healthy.png'),
			title: '运动健身',
			subTitle: 'Exercise and Fitness'
		},
		{
			image: getImageUrl('home-meetting.png'),
			title: '商务会议',
			subTitle: 'Business Conference'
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
	if (data.selectedHealthyIndex < data.healthyCategories.length - 1) {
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
