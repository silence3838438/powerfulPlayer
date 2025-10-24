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
// 引入独立的产品页面样式文件
@use '@/assets/styles/product.scss';
</style>
