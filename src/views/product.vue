<template>
	<div class="product-container">
		<!-- 顶部产品标题和视频区 -->
		<div class="product-bg">
			<div class="product-text">
				<h1 class="product-title">产品介绍</h1>
				<p class="product-subtitle">Product Introduction</p>
			</div>
			
			<!-- 产品视频播放器 -->
			<div class="product-video-player">
				<div class="video-container" :class="{ 'fullscreen': data.isFullscreen }">
					<div 
						class="video-content" 
						@mouseenter="onMouseEnter" 
						@mouseleave="onMouseLeave"
					>
						<video 
							ref="videoPlayer"
							:src="data.videoUrl"
							:poster="data.images.productPoster"
							class="video-element"
							autoplay
							muted
							playsinline
							webkit-playsinline
							loop
						></video>
					</div>
				</div>
			</div>
		</div>

		<!-- 产品内容标签页 -->
		<div class="product-table">
			<!-- 标签导航 -->
			<div class="tab-container">
				<div 
					v-for="(tab, index) in data.tabs" 
					:key="index"
					class="tab-item"
					:class="{ active: data.activeTab === index }"
					@click="switchTab(index)"
				>
					{{ tab.title }}
				</div>
			</div>

			<!-- 标签内容 -->
			<div class="tab-content">
				<!-- 维生素D2标签 -->
				<div v-if="data.activeTab === 0" class="content-item">
					<p class="paragraph animate-on-scroll" v-html="data.productContent.tab0.paragraph1"></p>
					<img :src="data.images.product2" alt="产品图片" class="content-bg-image" />
					<p class="paragraph secondary animate-on-scroll" v-html="data.productContent.tab0.paragraph2"></p>
				</div>

				<!-- 产品介绍标签 -->
				<div v-if="data.activeTab === 1" class="content-item">
					<p class="paragraph animate-on-scroll" v-html="data.productContent.tab1.paragraph1"></p>
					<img :src="data.images.product3" alt="产品图片" class="content-bg-image" />
				</div>

				<!-- 适应人群标签 -->
				<div v-if="data.activeTab === 2" class="content-item">
					<p class="paragraph animate-on-scroll" v-html="data.productContent.tab2.paragraph1"></p>
					<img :src="data.images.product3" alt="产品图片" class="content-bg-image" />
					<p class="paragraph secondary animate-on-scroll" v-html="data.productContent.tab2.paragraph2"></p>
				</div>
			</div>
		</div>

		<!-- 页脚 -->
		<div class="home-footer">
			<Footer :isFixed="false" />
		</div>
	</div>
</template>

<script setup>
import { reactive, ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import Footer from '@/components/footer/index.vue'
import { getImageUrl,getVideoUrl } from '@/constants'

// ============ 统一数据管理 ============
const data = reactive({
	// 图片和视频资源
	images: {
		productPoster: getImageUrl('product1.png'),
		product2: getImageUrl('product2.png'),
		product3: getImageUrl('product3.png')
	},
	
	videoUrl: getVideoUrl('paotengpian.mp4'),
	
	// 标签数据
	tabs: [
		{ title: '维生素D2' },
		{ title: '产品介绍' },
		{ title: '适宜人群' }
	],
	
	// 产品内容数据
	productContent: {
		tab0: {
			paragraph1: '维生素D2是维生素D的一种重要形式，对维持人体正常生理功能至关重要。<br>它参与钙磷代谢，促进骨骼发育和维持骨密度，对预防骨质疏松具有重要作用。<br>同时维生素D2还参与免疫调节、心血管健康等多个方面，是人体不可或缺的营养素。',
			paragraph2: '金手宝维生素D2泡腾片充分考虑了不同年龄段人群的需求，采用科学配方和工艺设计，确保产品适合各年龄段人群食用。<br>无论是儿童、青少年、成年人还是老年人，都能通过这款产品获得充足的维生素D2，满足身体健康的需求。'
		},
		tab1: {
			paragraph1: '【主要原料】维生素D2<br>【辅料】乳糖、碳酸氢钠、柠檬酸、聚乙二醇、佛手粉等<br>【功效成分及含量】每片含维生素D210‌μg<br>【适宜人群】需要补充维生素D的1-17岁人群及成人、孕妇、乳母<br>【不适宜人群】1岁以下人群<br>【食用方法及食用量】每日1次，每次1片，食用方法：每片月50ml温开水或凉开水泡腾溶解后饮用<br>【执行标准】Q/JFS0013S<br>【备案号】食健备G202433000165'
		},
		tab2: {
			paragraph1: '维生素D2泡腾片适宜各年龄段人群食用，特别是需要补充维生素D2的儿童、孕妇、老年人以及骨质疏松患者等。<br>食用方法简单，只需将泡腾片放入适量温水中，待其完全溶解后即可饮用。<br>建议每日一片，以满足身体对维生素D2的需求。',
			paragraph2: '金手宝维生素D2泡腾片充分考虑了不同年龄段人群的需求，采用科学配方和工艺设计，确保产品适合各年龄段人群食用。<br>无论是儿童、青少年、成年人还是老年人，都能通过这款产品获得充足的维生素D2，满足身体健康的需求。'
		}
	},
	
	// 状态管理
	activeTab: 0,
	isPlaying: false,
	isFullscreen: false
})

// 视频播放器引用（保持为 ref）
const videoPlayer = ref(null)

// ============ 交互方法 ============
/**
 * 切换标签页
 */
const switchTab = (index) => {
	data.activeTab = index
}

/**
 * 鼠标悬浮时播放视频
 */
const onMouseEnter = () => {
	if (!data.isPlaying && videoPlayer.value) {
		togglePlay()
	}
}

/**
 * 鼠标离开时暂停视频
 */
const onMouseLeave = () => {
	if (data.isPlaying && videoPlayer.value) {
		togglePlay()
	}
}

/**
 * 切换播放/暂停
 */
const togglePlay = () => {
	if (videoPlayer.value) {
		if (data.isPlaying) {
			videoPlayer.value.pause()
		} else {
			const playPromise = videoPlayer.value.play()
			if (playPromise !== undefined) {
				playPromise.catch(error => {
					console.log('视频播放失败:', error)
				})
			}
		}
		data.isPlaying = !data.isPlaying
	}
}

/**
 * 监听全屏状态变化
 */
const handleFullscreenChange = () => {
	data.isFullscreen = !!(
		document.fullscreenElement ||
		document.webkitFullscreenElement ||
		document.mozFullScreenElement ||
		document.msFullscreenElement
	)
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

// 监听标签切换，重新初始化动画
watch(() => data.activeTab, () => {
	nextTick(() => {
		// 重置所有动画元素的状态
		const animateElements = document.querySelectorAll('.animate-on-scroll')
		animateElements.forEach(el => {
			el.classList.remove('visible')
		})
		// 重新初始化动画观察器
		setTimeout(() => {
			initScrollAnimation()
		}, 50)
	})
})

// ============ 生命周期 ============
onMounted(() => {
	// 添加全屏状态监听
	document.addEventListener('fullscreenchange', handleFullscreenChange)
	document.addEventListener('webkitfullscreenchange', handleFullscreenChange)
	document.addEventListener('mozfullscreenchange', handleFullscreenChange)
	document.addEventListener('MSFullscreenChange', handleFullscreenChange)
	
	// 检测是否为移动设备
	const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
	
	// 延迟自动播放视频
	setTimeout(() => {
		if (videoPlayer.value) {
			if (isMobile) {
				videoPlayer.value.muted = true
			}
			videoPlayer.value.play().then(() => {
				data.isPlaying = true
			}).catch(error => {
				console.log('自动播放失败:', error)
			})
		}
	}, 500)
	
	// 初始化滚动动画
	setTimeout(() => {
		initScrollAnimation()
	}, 100)
})

onUnmounted(() => {
	// 移除事件监听
	document.removeEventListener('fullscreenchange', handleFullscreenChange)
	document.removeEventListener('webkitfullscreenchange', handleFullscreenChange)
	document.removeEventListener('mozfullscreenchange', handleFullscreenChange)
	document.removeEventListener('MSFullscreenChange', handleFullscreenChange)
	
	// 停止视频播放
	if (videoPlayer.value) {
		videoPlayer.value.pause()
		data.isPlaying = false
	}
})
</script>

<style lang="scss" scoped>
// ============ 公共样式混合 ============
@mixin hover-scale($scale: 1.05) {
	transition: transform 0.6s ease;
	cursor: pointer;
	
	&:hover {
		transform: scale($scale) translateZ(0);
	}
	
	&:active {
		transform: scale($scale + 0.03) translateZ(0);
	}
}

// ============ 主容器 ============
.product-container {
	padding: 0;
	min-height: 100vh;
	background-color: #f5f5f5;
	margin-top: 60px;
}

// ============ 顶部产品区 ============
.product-bg {
	height: 45vh;
	background-repeat: no-repeat;
	background-color: transparent;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	position: relative;
}

.product-text {
	position: absolute;
	top: 50px;
	text-align: center;
	z-index: 2;
}

.product-title {
	font-size: 1.4rem;
	font-weight: bold;
	color: #333;
	margin: 0 0 5px 0;
	font-family: 'Arial Black', Arial, sans-serif;
}

.product-subtitle {
	font-size: 0.8rem;
	color: #999;
	margin: 0;
}

// ============ 视频播放器 ============
.product-video-player {
	margin-top: 200px;
	width: 80%;
	max-width: 100%;
	max-height: 100%;
}

.video-container {
	background: transparent;
	border-radius: 25px;
	overflow: hidden;
	position: relative;
	box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
	transition: all 0.3s ease;
	margin-top: 2rem;
	
	&.fullscreen {
		position: fixed;
		top: 0;
		left: 0;
		width: 100vw;
		height: 100vh;
		z-index: 9999;
		border-radius: 0;
		background: #000;
		
		.video-content {
			height: 100vh;
			margin-top: 0;
		}
		
		.video-element {
			width: 100%;
			height: 100%;
			object-fit: contain;
		}
	}
}

.video-content {
	position: relative;
	width: 100%;
	height: 600px;
	cursor: pointer;
}

.video-element {
	width: 100%;
	height: 100%;
	object-fit: cover;
	margin: 0;
	padding: 0;
}

// ============ 标签页 ============
.product-table {
	max-width: 1200px;
	margin: 25rem auto 100px auto;
	width: 100%;
}

.tab-container {
	display: flex;
	border-bottom: 1px solid #e0e0e0;
	margin-bottom: 1.5rem;
	flex-direction: row;
	justify-content: center;
	flex-wrap: nowrap;
	overflow-x: auto;
	-webkit-overflow-scrolling: touch;
}

.tab-item {
	padding: 1rem 1.5rem;
	cursor: pointer;
	font-size: 1.2rem;
	color: #666;
	border-bottom: 3px solid transparent;
	transition: all 0.3s ease;
	position: relative;
	white-space: nowrap;
	flex-shrink: 0;
	min-width: max-content;
	
	&::after {
		content: '';
		position: absolute;
		bottom: -3px;
		left: 50%;
		transform: translateX(-50%);
		width: 0;
		height: 3px;
		background-color: #72B84A;
		transition: width 0.3s ease;
	}
	
	&:hover {
		color: #72B84A;
	}
	
	&.active {
		color: #72B84A;
		font-weight: bold;
		
		&::after {
			width: 100px;
		}
	}
}

.tab-content {
	min-height: 300px;
	margin-top: 3.5rem;
}

.content-item {
	.paragraph {
		color: #666666;
		line-height: 1.4rem;
		font-size: 1rem;
		text-align: center;
		margin-bottom: 1rem;
		margin-top: 0.5rem;
		padding: 0 2rem;
		line-height: 2;
		
		&.secondary {
			margin-top: 2rem;
		}
	}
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

.content-bg-image {
	width: 100%;
	height: auto;
	object-fit: contain;
	margin-top: 2rem;
	display: block;
	@include hover-scale(1.05);
}

// ============ 页脚 ============
.home-footer {
	width: 100%;
	margin-top: 2rem;
}

// ============ 响应式设计 ============
// 大屏PC适配
@media (min-width: 1200px) {
	.product-bg {
		height: 60vh;
	}
	
	.product-title {
		font-size: 1.6rem !important;
	}
	
	.product-subtitle {
		font-size: 1.0rem !important;
	}
	
	.product-video-player {
		margin-top: 220px !important;
	}
	
	.video-container {
		width: 100%;
		max-width: 1200px;
		margin: 2rem auto;
	}
	
	.video-content {
		height: 80vh;
		min-height: 600px;
		max-height: 900px;
	}
	
	.product-table {
		margin: 23rem auto 100px auto;
	}
	
	.tab-item {
		padding: 1.5rem 4rem;
		font-size: 1.4rem;
	}
	
	.content-item .paragraph {
		font-size: 1.2rem;
		line-height: 3rem;
		
		&.secondary {
			margin-top: 3rem !important;
		}
	}
	
	.content-bg-image {
		width: 100vw;
		margin-left: calc(-50vw + 50%);
		margin-right: calc(-50vw + 50%);
	}
}

// 超大屏PC适配
@media (min-width: 1600px) {
	.product-bg {
		height: 70vh;
	}
	
	.product-title {
		font-size: 1.6rem !important;
	}
	
	.product-subtitle {
		font-size: 1rem !important;
	}
	
	.product-video-player {
		margin-top: 240px !important;
	}
	
	.video-container {
		width: 100%;
		max-width: 1400px;
		margin: 2rem auto;
	}
	
	.video-content {
		height: 85vh;
		min-height: 700px;
		max-height: 1200px;
	}
	
	.product-table {
		margin: 20rem auto 100px auto;
	}
	
	.tab-item {
		padding: 2rem 4.5rem;
		font-size: 1.5rem;
	}
	
	.content-item .paragraph {
		font-size: 1.1rem;
		line-height: 3rem;
		
		&.secondary {
			margin-top: 3.5rem !important;
		}
	}
	
	.content-bg-image {
		width: 100vw;
		margin-left: calc(-50vw + 50%);
		margin-right: calc(-50vw + 50%);
	}
}

// 中等手机适配
@media (max-width: 768px) {
	.product-text {
		top: 3rem;
	}
	
	.product-video-player {
		margin-top: 6rem;
		width: 85%;
	}
	
	.video-content {
		height: 235px;
	}
	
	.tab-container {
		padding: 0 1rem;
		gap: 3px;
	}
	
	.tab-item {
		padding: 0.6rem 0.8rem;
		font-size: 0.9rem;
		text-align: center;
		min-width: 100px;
		white-space: nowrap;
		flex-shrink: 0;
	}
}

// 小屏手机适配
@media (max-width: 720px) {
	.product-container {
		overflow-x: hidden;
		width: 100%;
	}
	
	.video-element {
		object-fit: cover;
	}
	
	.product-bg {
		height: 40vh;
	}
	
	.product-title {
		font-size: 1.2rem;
	}
	
	.product-subtitle {
		font-size: 0.7rem;
	}
	
	.product-table {
		margin: 2rem 0 2rem 0;
		padding: 0;
		width: 100vw;
		margin-left: calc(-50vw + 50%);
		position: relative;
		z-index: 10;
	}
	
	.tab-container {
		flex-direction: row;
		gap: 3px;
		justify-content: center;
		flex-wrap: nowrap;
		overflow-x: auto;
		-webkit-overflow-scrolling: touch;
		padding: 0 1rem;
	}
	
	.tab-item {
		padding: 0.6rem 0.8rem;
		font-size: 0.9rem;
		text-align: center;
		min-width: 100px;
		white-space: nowrap;
		flex-shrink: 0;
	}
	
	.tab-content {
		margin-top: 1.5rem;
	}
	
	.content-item .paragraph {
		font-size: 0.8rem !important;
		line-height: 1.6;
		padding: 0 2rem;
		text-align: center;
		word-break: keep-all;
		word-wrap: break-word;
		text-align-last: center;
		
		&:first-child {
			margin-top: 0.2rem !important;
			padding: 0 2rem;
			text-justify: inter-ideograph;
		}
		
		&.secondary {
			margin-top: 2.5rem !important;
		}
	}
	
	.content-bg-image {
		width: 100%;
		margin-top: 1rem;
	}
	
	.home-footer {
		width: 100%;
		margin-top: 2rem;
	}
}

// 超小屏手机适配
@media (max-width: 480px) {
	.product-text {
		top: 25px;
	}
	
	.product-bg {
		height: 20vh;
	}
	
	.product-title {
		font-size: 1.1rem;
	}
	
	.product-video-player {
		margin-top: 140px;
		width: 90%;
	}
	
	.video-content {
		height: 220px;
	}
	
	.product-table {
		margin: 12rem 0 1rem 0 !important;
		width: 100vw;
		margin-left: calc(-50vw + 50%);
	}
	
	.tab-container {
		flex-direction: row;
		gap: 3px;
		flex-wrap: nowrap;
		overflow-x: auto;
		-webkit-overflow-scrolling: touch;
		justify-content: center;
		padding: 0 1rem;
	}
	
	.tab-item {
		padding: 0.5rem 0.8rem;
		font-size: 1rem;
		min-width: 80px;
		white-space: nowrap;
		flex-shrink: 0;
	}
	
	.tab-content {
		padding: 0;
		margin-top: 3rem;
	}
	
	.content-item .paragraph {
		font-size: 0.8rem !important;
		line-height: 2;
		padding: 0 2rem;
		text-align: center;
		word-break: keep-all;
		word-wrap: break-word;
		text-align-last: center;
		
		&:first-child {
			margin-top: 0.1rem !important;
			padding: 0 2rem;
			text-justify: inter-ideograph;
		}
		
		&.secondary {
			margin-top: 2rem !important;
		}
	}
	
	.content-bg-image {
		width: 100%;
		margin-top: 0.5rem;
	}
	
	.home-footer {
		width: 100%;
		margin-top: 2rem;
	}
}
</style>
