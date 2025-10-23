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
// ============ 公共样式混合 ============
@mixin gpu-acceleration {
	-webkit-transform: translateZ(0);
	transform: translateZ(0);
	-webkit-backface-visibility: hidden;
	backface-visibility: hidden;
}

@mixin hover-scale($scale: 1.05) {
	transition: transform 0.6s ease;
	cursor: pointer;
	
	&:hover {
		transform: scale($scale) translateZ(0);
	}
}

// ============ 主容器 ============
.home-container {
	width: 100vw;
	min-height: 182vh;
	position: relative;
	background: transparent;
	overflow-x: hidden;
	padding-bottom: 0;
	-webkit-overflow-scrolling: touch;
	@include gpu-acceleration;
}

// ============ 轮播图区域 ============
.carousel-view {
	width: 100vw;
	height: 100vh;
	margin-top: 0;
	position: relative;
	z-index: 10;
	overflow: hidden;
	@include gpu-acceleration;
	@include hover-scale(1.02);
}

.carousel-item,
.carousel-image {
	width: 100vw;
	height: 100vh;
}

// ============ 产品展示区 ============
.home-part {
	width: 100vw;
	height: 110vh;
	background-repeat: no-repeat;
	background-size: cover;
	background-position: center;
	background-attachment: scroll;
	margin-left: calc(-50vw + 50%);
	margin-right: calc(-50vw + 50%);
	margin-top: 0;
	position: relative;
	overflow: hidden;
	border-radius: 25px;
	-webkit-border-radius: 25px;
	@include gpu-acceleration;
	@include hover-scale(1.03);
	
	&:active {
		transform: scale(1.06) translateZ(0);
	}
}

// ============ 适用人群区域 ============
.applicable-population {
	display: flex;
	flex-direction: column;
	padding: 10px 0;
	background-color: transparent;
	width: 100vw;
	margin: 1rem 1rem 2rem 0;
	position: relative;
	z-index: 1;
	-webkit-overflow-scrolling: touch;
	@include gpu-acceleration;
}

// ============ 区块标题样式 ============
.section-header {
	display: flex;
	flex-direction: row;
	justify-content: space-between;
	text-align: left;
	
	.header-content {
		display: flex;
		flex-direction: column;
	}
	
	.title {
		font-size: 1.1rem;
		font-weight: bold;
	}
	
	.description {
		font-size: 0.8rem;
		color: gray;
		margin-top: 5px;
	}
}

.top-people {
	margin: 0 20px;
}

// ============ 人群分类卡片 ============
// 人群分类外层容器
.people-category-wrapper {
	overflow: hidden;
	width: 100%;
	position: relative;
	margin: 2rem auto 0 0rem;
	padding: 0 0rem;
}

.people-category {
	display: flex;
	flex-direction: row;
	align-items: center;
	justify-content: center;
	gap: 1rem;
	width: 100%;
}

.category-item {
	display: flex;
	flex-direction: column;
	cursor: pointer;
	transition: all 0.6s ease;
	flex: 1;
	height: 20rem;
	max-width: 210px;
	min-width: 0;
	min-height: 200px;
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	border-radius: 8px;
	overflow: hidden;
	position: relative;
	@include gpu-acceleration;
	
	&:hover {
		transform: scale(1.08) translateZ(0);
	}
	
	&:active {
		transform: scale(1.12) translateZ(0);
	}
	
	&.category-item-clicked {
		transform: scale(1.1) translateZ(0) !important;
		z-index: 10;
	}
}

.category-title-overlay {
	position: absolute;
	bottom: 2rem;
	left: 50%;
	transform: translateX(-50%);
	text-align: center;
	z-index: 2;
	pointer-events: none;
}

.category-title-chinese {
	color: rgba(255, 255, 255, 0.9);
	font-size: 1.2rem;
	font-weight: bold;
	text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
	margin-bottom: 0.2rem;
	line-height: 1.2;
}

.category-title-english {
	color: rgba(255, 255, 255, 0.8);
	font-size: 0.8rem;
	font-weight: normal;
	text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
	line-height: 1.2;
}

// ============ 沙滩场景图 ============
.beach-view {
	width: 100vw;
	height: 57rem;
	background-repeat: no-repeat;
	background-size: 100%;
	background-attachment: scroll;
	margin-top: 2rem;
	position: relative;
	@include gpu-acceleration;
	@include hover-scale(1.03);
	
	&:active {
		transform: scale(1.06) translateZ(0);
	}
}

// ============ 健康分类区域 ============
.healthy-view {
	position: absolute;
	top: calc(52% + 3rem);
	left: 48%;
	transform: translateX(-50%);
	width: 85%;
	height: 33rem;
	background-color: white;
	border-radius: 25px;
	box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
	z-index: 10;
	padding: 2rem 1rem;
	box-sizing: border-box;
}

.healthy-top-people {
	margin: 0;
}

.arrow-buttons {
	display: flex;
	gap: 10px;
	align-items: center;
}

.arrow-left,
.arrow-right {
	width: 15px;
	height: 15px;
	cursor: pointer;
	transition: transform 0.3s ease;
	
	&:hover {
		transform: scale(1.2);
	}
}

.healthy-category {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-top: 20px;
	gap: 0rem;
	padding: 0 0.5rem;
}

.healthy-item {
	flex: 1;
	display: block;
	padding: 0;
	cursor: pointer;
	transition: transform 0.3s ease;
	margin: 0 0.02rem;
	text-align: center;
	
	&:hover {
		transform: scale(1.1);
	}
	
	&:active {
		transform: scale(0.95);
	}
	
	&.active {
		transform: scale(1.05) !important;
	}
}

.healthy-content {
	display: block;
	width: 100%;
	text-align: center;
}

.healthy-image {
	width: 85%;
	height: 20rem;
	object-fit: cover;
	display: block;
	max-width: 100%;
	margin: 0.5rem auto;
	border-radius: 1rem;
	-webkit-object-fit: contain;
	-webkit-transform: translateZ(0);
}

.healthy-text {
	display: block;
	margin-top: 10px;
	width: 100%;
	text-align: center;
}

.healthy-title {
	font-size: 1.1rem;
	color: #333;
	text-align: center;
	width: 100%;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
	display: block;
	margin: 0;
}

.healthy-subtitle {
	font-size: 0.8rem;
	color: #666;
	text-align: center;
	margin-top: 2px;
	width: 100%;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
	display: block;
}

// ============ 滚动动画效果 ============
.animate-on-scroll {
	opacity: 0;
	transform: translateY(50px) scale(0.95);
	transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1),
	            transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
	
	&.visible {
		opacity: 1;
		transform: translateY(0) scale(1);
	}
}

// 特殊处理：.healthy-view 需要保持 translateX(-50%) 居中定位
.healthy-view.animate-on-scroll {
	opacity: 0;
	transform: translateX(-50%) translateY(50px) scale(0.95);
	
	&.visible {
		opacity: 1;
		transform: translateX(-50%) translateY(0) scale(1);
	}
}

// ============ 页脚 ============
.home-footer {
	width: 100%;
	margin-top: 0;
}

// ============ 轮播图指示器样式 ============
:deep(.el-carousel__indicators) {
	position: absolute;
	bottom: 20px;
	left: 50%;
	transform: translateX(-50%);
	z-index: 10;

	.el-carousel__indicator {
		.el-carousel__button {
			width: 8px;
			height: 8px;
			border-radius: 50%;
			background-color: #ccc;
			border: none;
			transition: all 0.6s ease;
		}

		&.is-active .el-carousel__button {
			background-color: #6FBA45;
			transform: scale(1.2);
		}

		&:hover .el-carousel__button {
			background-color: #999;
		}
	}
}

// ============ 响应式设计 ============
// 平板适配
@media (max-width: 1024px) {
	.home-container {
		min-height: 90vh;
	}
	
	.people-category-wrapper {
		padding: 0 2rem;
	}
	
	.healthy-title {
		font-size: 0.8rem;
	}

	.healthy-subtitle {
		font-size: 0.6rem;
	}
	
	.section-header .description {
		font-size: 0.7rem !important;
	}
}

// 大屏PC适配
@media (min-width: 1200px) {
	// 区块标题
	.top-people {
		margin: 0 3rem;
		
		.title {
			font-size: 1.2rem !important;
		}
		
		.description {
			font-size: 0.9rem !important;
		}
	}
	
	.description-text {
		font-size: 0.9rem !important;
	}
	
	// 人群分类
	.people-category-wrapper {
		padding: 0 3rem 0 0rem !important;
	}
	
	.people-category {
		gap: 2rem !important;
		padding-bottom: 2rem;
		box-sizing: border-box;
	}
	
	.category-item {
		height: 25rem;
		min-height: 300px;
		flex: 1;
		max-width: 260px;
		
		&:hover {
			transform: scale(1.1) translateZ(0);
		}
		
		&:active {
			transform: scale(1.15) translateZ(0);
		}
	}
	
	.category-title-overlay {
		bottom: 2.5rem;
	}
	
	.category-title-chinese {
		font-size: 1.4rem;
		margin-bottom: 0.3rem;
	}
	
	.category-title-english {
		font-size: 0.9rem;
	}
	
	// 沙滩视图
	.beach-view {
		height: 65rem;
		margin-top: 3rem;
	}
	
	// 健康分类区
	.healthy-view {
		top: calc(59% + 1rem);
		left: 50%;
		width: 80%;
	}
	
	.healthy-top-people {
		padding: 0 2rem;
		
		.title {
			font-size: 1.2rem !important;
		}
		
		.description {
			font-size: 0.9rem !important;
			margin-top: 8px !important;
		}
	}
	
	.arrow-left,
	.arrow-right {
		width: 20px !important;
		height: 20px !important;
	}
	
	.healthy-title {
		font-size: 1.1rem !important;
	}
	
	.healthy-subtitle {
		font-size: 0.8rem !important;
	}
	
	.healthy-item {
		margin: 0;
	}
	
	// 轮播图
	:deep(.el-carousel),
	:deep(.el-carousel__container),
	:deep(.el-carousel-item),
	:deep(.el-image) {
		width: 100vw !important;
		height: 100vh !important;
	}
}

// 超大屏PC适配
@media (min-width: 1600px) {
	.top-people {
		margin: 0 3rem;
		
		.title {
			font-size: 1.4rem !important;
		}
		
		.description {
			font-size: 0.9rem !important;
		}
	}
	
	.description-text {
		font-size: 1rem !important;
	}
	
	.people-category-wrapper {
		margin: 35px auto 0 auto;
	}
	
	.people-category {
		gap: 2rem;
	}
	
	.category-item {
		height: 30rem;
		min-height: 350px;
		flex: 0 0 320px;
		max-width: 320px;
		
		&:hover {
			transform: scale(1.12) translateZ(0);
		}
		
		&:active {
			transform: scale(1.18) translateZ(0);
		}
	}
	
	.category-title-overlay {
		bottom: 3rem;
	}
	
	.category-title-chinese {
		font-size: 1.6rem;
		margin-bottom: 0.4rem;
	}
	
	.category-title-english {
		font-size: 1rem;
	}
	
	.beach-view {
		height: 75rem;
		margin-top: 5rem;
	}
	
	.healthy-view {
		top: calc(59% + 1rem);
		left: 50%;
		width: 75%;
	}
	
	.healthy-top-people {
		padding: 0 2.5rem;
		
		.title {
			font-size: 1.4rem !important;
		}
		
		.description {
			font-size: 0.8rem !important;
			margin-top: 8px !important;
		}
	}
	
	.arrow-left,
	.arrow-right {
		width: 24px !important;
		height: 24px !important;
	}
	
	.healthy-title {
		font-size: 1.3rem !important;
	}
	
	.healthy-subtitle {
		font-size: 0.9rem !important;
	}
}

// 中等手机适配  
@media (max-width: 1000px) {
	.home-container {
		overflow-x: hidden;
		width: 100%;
	}
	
	.carousel-view {
		height: 45vh !important;
		width: 100vw;
		margin-left: calc(-50vw + 50%);
		margin-right: calc(-50vw + 50%);
		
		&:hover {
			transform: scale(1.05) translateZ(0);
		}
		
		&:active {
			transform: scale(1.08) translateZ(0);
		}
	}
	
	:deep(.el-carousel),
	:deep(.el-carousel__container),
	:deep(.el-carousel-item) {
		width: 100vw !important;
		height: 45vh !important;
		position: relative !important;
	}
	
	:deep(.el-image) {
		width: 100vw !important;
		height: 45vh !important;
		object-fit: contain;
		object-position: center;
	}
	
	.home-part {
		height: 30vh;
		padding-top: 3rem;
		margin-top: -1rem;
		width: 100vw;
		position: relative;
		z-index: 5;
		border-radius: 25px;
		-webkit-border-radius: 25px;
		
		&:hover {
			transform: scale(1.03) translateZ(0);
		}
		
		&:active {
			transform: scale(1.06) translateZ(0);
		}
	}
	
	.applicable-population {
		margin: 1rem 0 2rem 0;
		width: 100%;
		position: relative;
		z-index: 10;
	}
	
	.people-category-wrapper {
		margin: 1rem 0 0 0;
		padding: 0 20px;
		overflow: hidden;
		box-sizing: border-box;
	}
	
	.people-category {
		gap: 8px;
		justify-content: space-between;
	}
	
	.category-item {
		flex: 1;
		height: 10rem;
		min-height: 128px;
		
		&:hover {
			transform: scale(1.05) translateZ(0);
		}
		
		&:active {
			transform: scale(1.08) translateZ(0);
		}
	}
	
	.category-title-overlay {
		bottom: 1rem;
	}
	
	.category-title-chinese {
		font-size: 0.9rem;
		margin-bottom: 0.1rem;
	}
	
	.category-title-english {
		font-size: 0.7rem;
	}
	
	.beach-view {
		height: 15rem;
		margin: 1rem 0;
		width: 100vw;
	}
	
	.healthy-view {
		width: 94%;
		height: 22rem;
		margin: -6rem auto 2rem auto;
		padding: 2.5rem 1.5rem;
		position: relative;
	}
	
	.healthy-category {
		flex-direction: row;
		gap: 0.5rem;
		width: 100%;
		padding: 0;
		justify-content: space-between;
	}
	
	.healthy-item {
		flex: 1;
		padding: 0;
		margin: 0;
	}
	
	.healthy-image {
		width: 95%;
		height: 150px;
	}
	
	.healthy-title {
		font-size: 0.8rem;
	}
	
	.healthy-subtitle {
		font-size: 0.6rem;
	}
	
	.healthy-top-people .description {
		margin-top: 8px !important;
	}
	
	.home-footer {
		width: 100vw;
		margin-top: 2rem;
	}
	
	// 轮播图指示器
	:deep(.el-carousel__indicators) {
		position: absolute !important;
		bottom: 10px !important;
		left: 50% !important;
		transform: translateX(-50%) !important;
		z-index: 30 !important;
		width: auto !important;
		height: auto !important;
		display: flex !important;
		gap: 8px !important;
	}
	
	:deep(.el-carousel__indicator) {
		width: 10px !important;
		height: 10px !important;
		margin: 0 3px !important;
		
		.el-carousel__button {
			width: 8px !important;
			height: 8px !important;
			border-radius: 50% !important;
			background-color: #ccc !important;
			border: none !important;
			transition: all 0.3s ease !important;
		}
		
		&.is-active .el-carousel__button {
			background-color: #6FBA45 !important;
			transform: scale(1.2) !important;
		}
		
		&:hover .el-carousel__button {
			background-color: #999 !important;
		}
	}
}

// 小屏手机适配
@media (max-width: 480px) {
	.home-container {
		min-height: 190vh;
		overflow-x: hidden;
		width: 100%;
	}
	
	.carousel-view {
		height: 45vh !important;
		width: 100vw;
		margin-left: calc(-50vw + 50%);
		margin-right: calc(-50vw + 50%);
		
		&:hover {
			transform: scale(1.05) translateZ(0);
		}
		
		&:active {
			transform: scale(1.08) translateZ(0);
		}
	}
	
	:deep(.el-carousel),
	:deep(.el-carousel__container),
	:deep(.el-carousel-item) {
		width: 100vw !important;
		height: 45vh !important;
		position: relative !important;
	}
	
	:deep(.el-image) {
		width: 100vw !important;
		height: 45vh !important;
		object-fit: contain;
		object-position: center;
	}
	
	.home-part {
		height: 32vh;
		padding-top: 2.5rem;
		margin-top: -1rem;
		width: 100vw;
		position: relative;
		z-index: 5;
		border-radius: 25px;
		-webkit-border-radius: 25px;
		
		&:hover {
			transform: scale(1.03) translateZ(0);
		}
		
		&:active {
			transform: scale(1.06) translateZ(0);
		}
	}
	
	.applicable-population {
		margin: 1rem 0 2rem 0;
		width: 100%;
		position: relative;
		z-index: 10;
	}
	
	.people-category-wrapper {
		margin: 1rem 0 0 0;
		padding: 0 15px;
		overflow: hidden;
		margin: 1rem 0.5rem !important;
		width: calc(100% - 10px);
	}
	
	.people-category {
		gap: 6px;
		justify-content: space-between;
	}
	
	.category-item {
		flex: 1;
		height: 8rem;
		min-height: 128px;
		
		&:hover {
			transform: scale(1.05) translateZ(0);
		}
		
		&:active {
			transform: scale(1.08) translateZ(0);
		}
	}
	
	.category-title-overlay {
		bottom: 0.8rem;
	}
	
	.category-title-chinese {
		font-size: 0.9rem;
		margin-bottom: 0.05rem;
	}
	
	.category-title-english {
		font-size: 0.7rem;
	}
	
	.beach-view {
		height: 15rem;
		margin: 1rem 0;
		width: 100vw;
	}
	
	.healthy-view {
		width: 96%;
		height: 19rem;
		margin: -8rem auto 0rem auto;
		padding: 1.5rem 0.8rem;
		position: relative;
		z-index: 5;
	}
	
	.healthy-category {
		flex-direction: row;
		gap:0rem !important;
		width: 100%;
		padding: 0;
		justify-content: space-between;
	}
	
	.healthy-item {
		flex: 1;
		padding: 0;
		margin: 0;
		border-radius: 8px;
		overflow: hidden;
	}
	
	.healthy-image {
		width: 90% !important;
		height: 130px;
		object-fit: cover;
	}
	
	.healthy-title {
		font-size: 0.75rem;
		padding: 0.3rem 0.2rem 0.1rem 0.2rem;
		margin: 0;
	}
	
	.healthy-subtitle {
		font-size: 0.55rem;
		padding: 0 0.2rem 0.3rem 0.2rem;
		margin: 0;
	}
	
	.healthy-top-people .description {
		margin-top: 8px !important;
	}
	
	.home-footer {
		width: 100vw;
		margin-top: 0rem;
		position: relative;
		z-index: 1;
	}
	
	// 轮播图指示器
	:deep(.el-carousel__indicators) {
		position: absolute !important;
		bottom: 10px !important;
		left: 50% !important;
		transform: translateX(-50%) !important;
		z-index: 30 !important;
		width: auto !important;
		height: auto !important;
		display: flex !important;
		gap: 8px !important;
	}
	
	:deep(.el-carousel__indicator) {
		width: 10px !important;
		height: 10px !important;
		margin: 0 3px !important;
		
		.el-carousel__button {
			width: 8px !important;
			height: 8px !important;
			border-radius: 50% !important;
			background-color: #ccc !important;
			border: none !important;
			transition: all 0.3s ease !important;
		}
		
		&.is-active .el-carousel__button {
			background-color: #6FBA45 !important;
			transform: scale(1.2) !important;
		}
		
		&:hover .el-carousel__button {
			background-color: #999 !important;
		}
	}
}
</style>
