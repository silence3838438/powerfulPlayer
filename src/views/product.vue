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
					<div class="video-content">
						<video 
							ref="videoPlayer"
							:src="data.pageData.video.videoUrl"
							:poster="data.pageData.video.videoPoster"
							class="video-element"
							autoplay
							muted
							playsinline
							webkit-playsinline
							x-webkit-airplay="allow"
							x5-video-player-type="h5"
							x5-video-orientation="portraint"
							preload="auto"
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
					v-for="(tab, index) in data.pageData.tabs" 
					:key="tab.id"
					class="tab-item"
					:class="{ active: data.activeTab === index }"
					@click="switchTab(index)"
				>
					{{ tab.title }}
				</div>
			</div>

			<!-- 标签内容 -->
			<div class="tab-content">
				<!-- 使用 v-for 循环渲染各个标签内容 -->
				<div 
					v-for="(tab, index) in data.pageData.tabs" 
					:key="tab.id"
					v-show="data.activeTab === index"
					class="content-item"
				>
					<!-- 顶部文字 -->
					<p 
						:class="['paragraph', 'animate-on-scroll', { 'product-info': index === 1, 'product-text-indent': index === 0 || index === 2 }]"
						v-html="tab.topText"
					></p>
					
					<!-- 产品图片 -->
					<img 
						v-for="image in tab.images"
						:key="image.src"
						:src="image.src"
						:alt="image.alt"
						class="content-bg-image"
					/>
					
					<!-- 底部文字（可选） -->
					<p 
						v-if="tab.bottomText"
						class="paragraph secondary animate-on-scroll"
						v-html="tab.bottomText"
					></p>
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
import { getImageUrl, getVideoUrl } from '@/constants'
// import { getProductPageData } from '@/api'

// ============ 数据管理 ============
const data = reactive({
	// 接口返回的页面数据（后端API返回此结构）
	pageData: {
		// 视频资源
		video: {
			videoUrl: getVideoUrl('paotengpian.mp4'),
			videoPoster: getImageUrl('product1.png')
		},
		
		// 标签数据
		tabs: [
			{
				id: 0,
				title: '维生素D2',
				topText: '<div class="mobile-line">&emsp;&emsp;维生素D2是维生素D的一种重要形式，对维持人体正常生理功能至关重要。</div><div class="mobile-line">&emsp;&emsp;它参与钙磷代谢，促进骨骼发育和维持骨密度，对预防骨质疏松具有重要作用。</div><div class="mobile-line">&emsp;&emsp;同时维生素D2还参与免疫调节、心血管健康等多个方面，是人体不可或缺的营养素。</div>',
				images: [
					{ src: getImageUrl('product2.png'), alt: '产品图片' }
				],
				bottomText: '<div class="mobile-line">&emsp;&emsp;金手宝维生素D2泡腾片充分考虑了不同年龄段人群的需求，采用科学配方和工艺设计，确保产品适合各年龄段人群食用。</div><div class="mobile-line">&emsp;&emsp;无论是儿童、青少年、成年人还是老年人，都能通过这款产品获得充足的维生素D2，满足身体健康的需求。</div>'
			},
			{
				id: 1,
				title: '产品介绍',
				topText: '【主要原料】维生素D2<br>【辅料】乳糖、碳酸氢钠、柠檬酸、聚乙二醇、佛手粉等<br>【功效成分及含量】每片含维生素D210‌μg<br>【适宜人群】需要补充维生素D的1-17岁人群及成人、孕妇、乳母<br>【不适宜人群】1岁以下人群<br>【食用方法及食用量】每日1次，每次1片，食用方法：每片月50ml温开水或凉开水泡腾溶解后饮用<br>【执行标准】Q/JFS0013S<br>【备案号】食健备G202433000165',
				images: [
					{ src: getImageUrl('product3.png'), alt: '产品图片' }
				]
			},
			{
				id: 2,
				title: '适宜人群',
				topText: '<div class="mobile-line">&emsp;&emsp;维生素D2泡腾片适宜各年龄段人群食用，特别是需要补充维生素D2的儿童、孕妇、老年人以及骨质疏松患者等。</div><div class="mobile-line">&emsp;&emsp;食用方法简单，只需将泡腾片放入适量温水中，待其完全溶解后即可饮用。</div><div class="mobile-line">&emsp;&emsp;建议每日一片，以满足身体对维生素D2的需求。</div>',
				images: [
					{ src: getImageUrl('product3.png'), alt: '产品图片' }
				],
				bottomText: '<div class="mobile-line">&emsp;&emsp;金手宝维生素D2泡腾片充分考虑了不同年龄段人群的需求，采用科学配方和工艺设计，确保产品适合各年龄段人群食用。</div><div class="mobile-line">&emsp;&emsp;无论是儿童、青少年、成年人还是老年人，都能通过这款产品获得充足的维生素D2，满足身体健康的需求。</div>'
			}
		]
	},
	
	// 状态管理（前端交互状态，不从接口获取）
	activeTab: 0,
	isFullscreen: false
})

// 视频播放器引用（保持为 ref）
const videoPlayer = ref(null)

// ============ 方法 ============
/**
 * 切换标签页
 */
const switchTab = (index) => {
	data.activeTab = index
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

/**
 * 尝试播放视频（移动端兼容）
 */
const tryPlayVideo = () => {
	if (videoPlayer.value) {
		console.log('尝试播放视频, src:', videoPlayer.value.src)
		console.log('视频属性:', {
			muted: videoPlayer.value.muted,
			autoplay: videoPlayer.value.autoplay,
			playsInline: videoPlayer.value.playsInline,
			readyState: videoPlayer.value.readyState
		})
		
		const playPromise = videoPlayer.value.play()
		
		if (playPromise !== undefined) {
			playPromise
				.then(() => {
					console.log('✅ 视频自动播放成功')
				})
				.catch((error) => {
					console.warn('⚠️ 视频自动播放失败，等待用户交互:', error.message)
					// 添加点击事件监听，用户交互后播放
					const playOnInteraction = () => {
						console.log('用户交互触发，尝试播放视频')
						if (videoPlayer.value) {
							videoPlayer.value.play()
								.then(() => console.log('✅ 用户交互后播放成功'))
								.catch(err => console.error('❌ 用户交互后播放失败:', err))
						}
						document.removeEventListener('click', playOnInteraction)
						document.removeEventListener('touchstart', playOnInteraction)
					}
					document.addEventListener('click', playOnInteraction, { once: true })
					document.addEventListener('touchstart', playOnInteraction, { once: true })
				})
		}
	} else {
		console.error('❌ 视频元素未找到')
	}
}

/**
 * 初始化视频事件监听
 */
const initVideoListeners = () => {
	if (videoPlayer.value) {
		videoPlayer.value.addEventListener('loadedmetadata', () => {
			console.log('视频 metadata 已加载')
		})
		videoPlayer.value.addEventListener('canplay', () => {
			console.log('视频可以播放')
		})
		videoPlayer.value.addEventListener('error', (e) => {
			console.error('视频加载错误:', e)
		})
	}
}

// ============ API调用 ============
/**
 * 获取产品页面数据
 * 注意：目前仅调用API不赋值，继续使用写死的数据，方便后续接口联调
 */
// const fetchProductData = async () => {
// 	try {
// 		const response = await getProductPageData()
// 		console.log('✅ 产品页面API调用成功，返回数据：', response)
// 		// TODO: 后续接口联调时，将response.data赋值给data.pageData
// 		// data.pageData = response.data
// 	} catch (error) {
// 		console.error('❌ 产品页面API调用失败：', error)
// 	}
// }

// ============ 生命周期 ============
onMounted(() => {
	// 调用产品页面数据接口（不赋值，继续使用写死数据）
	// fetchProductData()
	
	// 添加全屏状态监听
	document.addEventListener('fullscreenchange', handleFullscreenChange)
	document.addEventListener('webkitfullscreenchange', handleFullscreenChange)
	document.addEventListener('mozfullscreenchange', handleFullscreenChange)
	document.addEventListener('MSFullscreenChange', handleFullscreenChange)
	
	// 初始化滚动动画
	setTimeout(() => {
		initScrollAnimation()
	}, 100)
	
	// 初始化视频监听并尝试播放（延迟确保DOM已渲染）
	setTimeout(() => {
		initVideoListeners()
		tryPlayVideo()
	}, 500)
})

onUnmounted(() => {
	// 移除全屏状态监听
	document.removeEventListener('fullscreenchange', handleFullscreenChange)
	document.removeEventListener('webkitfullscreenchange', handleFullscreenChange)
	document.removeEventListener('mozfullscreenchange', handleFullscreenChange)
	document.removeEventListener('MSFullscreenChange', handleFullscreenChange)
})
</script>


<style lang="scss" scoped>
// 引入独立的产品页面样式文件
@use '@/assets/styles/product.scss';
</style>
