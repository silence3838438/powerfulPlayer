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
					v-for="banner in currentBanners" 
					:key="banner.id"
					class="carousel-item"
				>
					<el-image 
						class="carousel-image"
						:src="banner.currentSrc" 
						fit="cover" 
					/>
				</el-carousel-item>
			</el-carousel>
		</div>

		<!-- 产品展示区 -->
		<div 
			class="home-part animate-on-scroll"
			:style="{ backgroundImage: `url(${data.pageData.productBanner.imageUrl})` }"
		></div>

		<!-- 适用人群区域 -->
		<div class="applicable-population">
			<!-- 标题区 -->
			<div class="section-header top-people animate-on-scroll">
				<div class="header-content">
					<span class="title">{{ data.pageData.peopleCategory.title }}</span>
					<span class="description description-text">{{ data.pageData.peopleCategory.subtitle }}</span>
				</div>
			</div>

		<!-- 人群分类卡片 -->
		<div class="people-category-wrapper animate-on-scroll">
			<div class="people-category">
				<div 
					v-for="(category, index) in data.pageData.peopleCategory.categories" 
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
				class="beach-view animate-on-scroll"
				:style="{ backgroundImage: `url(${data.pageData.beachBanner.imageUrl})` }"
			></div>

			<!-- 健康分类区域 -->
			<div class="healthy-view animate-on-scroll">
				<!-- 健康区标题 -->
				<div class="section-header healthy-top-people">
					<div class="header-content">
						<span class="title">{{ data.pageData.healthyCategory.title }}</span>
						<span class="description">{{ data.pageData.healthyCategory.subtitle }}</span>
					</div>
					<div class="arrow-buttons">
						<img :src="data.pageData.healthyCategory.leftArrow" alt="左箭头" class="arrow-left" @click="prevHealthy" />
						<img :src="data.pageData.healthyCategory.rightArrow" alt="右箭头" class="arrow-right" @click="nextHealthy" />
					</div>
				</div>

				<!-- 健康分类卡片 -->
				<div class="healthy-category animate-on-scroll">
					<div 
						v-for="(category, index) in data.pageData.healthyCategory.scenarios" 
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
import { reactive, computed, onMounted, onBeforeUnmount } from 'vue'
import Footer from '@/components/footer/index.vue'
import { getImageUrl } from '@/constants'
// import { getHomePageData } from '@/api'

// ============ 数据管理 ============
const data = reactive({
	// 接口返回的页面数据（后端API返回此结构）
	pageData: {
		// 1. 轮播图区块
		carousel: {
			banners: [
				{ 
					id: 1, 
					src: getImageUrl('homeBanner1.jpg'),              // PC端图片（CDN）
					mobileSrc: getImageUrl('homeBanner1-mobile.jpg'), // 移动端图片（CDN）
					alt: '轮播图1' 
				},
				{ 
					id: 2, 
					src: getImageUrl('homeBanner2.jpg'),              // PC端图片（CDN）
					mobileSrc: getImageUrl('homeBanner2-mobile.jpg'), // 移动端图片（CDN）
					alt: '轮播图2' 
				}
			]
		},
		
		// 2. 产品展示图
		productBanner: {
			imageUrl: getImageUrl('home1.png')
		},
		
		// 3. 适用人群区块
		peopleCategory: {
			title: '适用人群',
			subtitle: '口感清新、居家必备，老人孩子都爱喝',
			categories: [
				{ id: 1, image: getImageUrl('home-people1.png'), title: '儿童', titleEn: 'Children' },
				{ id: 2, image: getImageUrl('home-people2.png'), title: '成年人', titleEn: 'Adult' },
				{ id: 3, image: getImageUrl('home-people3.png'), title: '老年人', titleEn: 'Old People' },
				{ id: 4, image: getImageUrl('home-people4.png'), title: '孕妇', titleEn: 'Pregnant' }
			]
		},
		
		// 4. 沙滩场景图
		beachBanner: {
			imageUrl: getImageUrl('home2.png')
		},
		
		// 5. 健康场景区块
		healthyCategory: {
			title: '随时随D 健康加D',
			subtitle: '每天喝一杯，补充维生素D，变得超享受',
			leftArrow: getImageUrl('home-left-arrow.png'),
			rightArrow: getImageUrl('home-green-right-arrow.png'),
			scenarios: [
				{ id: 1, image: getImageUrl('home-family.png'), title: '居家生活', subTitle: 'Home Life' },
				{ id: 2, image: getImageUrl('home-study.png'), title: '学习工作', subTitle: 'Study and Work' },
				{ id: 3, image: getImageUrl('home-healthy.png'), title: '运动健身', subTitle: 'Exercise and Fitness' },
				{ id: 4, image: getImageUrl('home-meetting.png'), title: '商务会议', subTitle: 'Business Conference' }
			]
		}
	},
	
	// 状态管理（前端交互状态，不从接口获取）
	clickedIndex: -1,              // 当前点击的人群分类索引
	selectedHealthyIndex: 0,        // 当前选中的健康分类索引
	clickTimer: null,               // 点击效果的定时器
	isMobile: false                 // 是否为移动端设备
})

// ============ 计算属性 ============
/**
 * 获取当前设备应该使用的轮播图列表
 */
const currentBanners = computed(() => {
	return data.pageData.carousel.banners.map(banner => ({
		...banner,
		currentSrc: data.isMobile ? banner.mobileSrc : banner.src
	}))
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
 * 切换到上一个健康分类
 */
const prevHealthy = () => {
	if (data.selectedHealthyIndex > 0) {
		data.selectedHealthyIndex--
	}
}

/**
 * 切换到下一个健康分类
 */
const nextHealthy = () => {
	if (data.selectedHealthyIndex < data.pageData.healthyCategory.scenarios.length - 1) {
		data.selectedHealthyIndex++
	}
}

/**
 * 直接选择指定的健康分类
 */
const selectHealthy = (index) => {
	data.selectedHealthyIndex = index
}

// ============ 设备检测 ============
/**
 * 检测当前设备是否为移动端
 */
const checkIsMobile = () => {
	data.isMobile = window.innerWidth <= 1000
}

/**
 * 处理窗口大小变化
 */
const handleResize = () => {
	checkIsMobile()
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

// ============ API调用 ============
/**
 * 获取首页数据
 * 注意：目前仅调用API不赋值，继续使用写死的数据，方便后续接口联调
 */
// const fetchHomeData = async () => {
// 	try {
// 		const response = await getHomePageData()
// 		console.log('✅ 首页API调用成功，返回数据：', response)
// 		// TODO: 后续接口联调时，将response.data赋值给data.pageData
// 		// data.pageData = response.data
// 	} catch (error) {
// 		console.error('❌ 首页API调用失败：', error)
// 	}
// }

// ============ 生命周期 ============
onMounted(() => {
	// 检测设备类型
	checkIsMobile()
	
	// 监听窗口大小变化
	window.addEventListener('resize', handleResize)
	
	// 调用首页数据接口（不赋值，继续使用写死数据）
	// fetchHomeData()
	
	// 初始化滚动动画
	setTimeout(() => {
		initScrollAnimation()
	}, 100)
})

// 组件卸载时清理定时器和事件监听器，防止内存泄漏
onBeforeUnmount(() => {
	if (data.clickTimer) {
		clearTimeout(data.clickTimer)
		data.clickTimer = null
	}
	
	// 移除窗口大小变化监听器
	window.removeEventListener('resize', handleResize)
})
</script>

<style lang="scss" scoped>
// 引入独立的首页样式文件
@use '@/assets/styles/home.scss';
</style>
