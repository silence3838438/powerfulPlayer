<template>
  <div class="product-container">
      <div class="product-bg">
        <div class="product-text">
          <h1 class="product-title">产品介绍</h1>
          <p class="product-subtitle">Product Introduction</p>
        </div>
        <div class="product-video-player">
          <div class="video-container" :class="{ 'fullscreen': data.isFullscreen }">
            <div class="video-content" @mouseenter="onMouseEnter" @mouseleave="onMouseLeave">
              <video 
                ref="videoPlayer"
                :src="data.currentVideo"
                @timeupdate="updateProgress"
                @loadedmetadata="updateDuration"
                @ended="onVideoEnded"
                :poster="product1"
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
      <div class="product-table">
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
        <div class="tab-content">
           <div v-if="data.activeTab === 0" class="content-item">
             <p style="margin-top: 0.5rem; line-height: 2;" v-html="data.productContent.tab0.paragraph1"></p>
			 <img :src="product2" alt="产品图片" class="content-bg-image" />
             <p style="margin-top: 2rem; line-height: 2; color:#666666" v-html="data.productContent.tab0.paragraph2"></p>
           </div>
          <div v-if="data.activeTab === 1" class="content-item">
            <p style="margin-top: 0.5rem; line-height: 2;" v-html="data.productContent.tab1.paragraph1"></p>
			 <img :src="product3" alt="产品图片" class="content-bg-image" />
          </div>
          <div v-if="data.activeTab === 2" class="content-item">
            <p style="margin-top: 0.5rem; line-height: 2;" v-html="data.productContent.tab2.paragraph1"></p>
			 <img :src="product3" alt="产品图片" class="content-bg-image" />
            <p style="margin-top: 2rem; line-height: 2; color:#666666" v-html="data.productContent.tab2.paragraph2"></p>
          </div>
        </div>
      </div>
      <div class="home-footer">
        <Footer :isFixed="false"></Footer>
      </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import Footer from '@/components/footer/index.vue'
import { getImageUrl } from '@/constants'

// 图片和视频资源 URL
const product1 = getImageUrl('product1.png')
const product2 = getImageUrl('product2.png')
const product3 = getImageUrl('product3.png')
const dachengVideo = getImageUrl('dachengVideo.mp4')
const paotengpianVideo = getImageUrl('paotengpian.mp4')
const backVideo = getImageUrl('backVideo.png')
const pause = getImageUrl('pause.png')
const playVideo = getImageUrl('playVideo.png')
const frontVideo = getImageUrl('frontVideo.png')
const smallScreen = getImageUrl('smallScreen.png')
const fullScreen = getImageUrl('fullScreen.png')

	// 统一数据管理
	const data = reactive({
		// 产品数据
		products: [
			{
				id: 1,
				name: '产品1',
				description: '产品1描述'
			},
			{
				id: 2,
				name: '产品2', 
				description: '产品2描述'
			}
		],
		// Tab标签数据
		tabs: [
			{ title: '维生素D2' },
			{ title: '产品介绍' },
			{ title: '适应人群' }
		],
		// 当前激活的tab
		activeTab: 0,
		// 视频播放相关数据
		isPlaying: false,
		isFullscreen: false,
		currentTime: 0,
		duration: 0,
		progressPercentage: 0,
		currentVideo: paotengpianVideo,
		currentVideoTitle: '产品介绍视频',
		// 产品介绍文字内容
		productContent: {
			tab0: {
				paragraph1: '维生素D2是维生素D的一种重要形式，对维持人体正常生理功能至关重要。<br>它参与钙磷代谢，促进骨骼发育和维持骨密度，对预防骨质疏松具有重要作用。<br>同时，维生素D2还参与免疫调节、心血管健康等多个方面，是人体不可或缺的营养素。',
				paragraph2: '金手宝维生素D2泡腾片充分考虑了不同年龄段人群的需求，采用科学配方和工艺设计，确保产品适合各年龄段人群食用。<br>无论是儿童、青少年、成年人还是老年人，都能通过这款产品获得充足的维生素D2，满足身体健康的需求。'
			},
			tab1: {
				paragraph1: '【主要原料】维生素D2<br>【辅料】乳糖、碳酸氢钠、柠檬酸、聚乙二醇、佛手粉等<br>【功效成分及含量】每片含维生素D210‌μg<br>【适宜人群】需要补充维生素D的1-17岁人群及成人、孕妇、乳母<br>【不适宜人群】1岁以下人群<br>【食用方法及食用量】每日1次，每次1片，食用方法：每片月50ml温开水或凉开水泡腾溶解后饮用<br>【执行标准】Q/JFS0013S<br>【备案号】食健备G202433000165',
				paragraph2: ''
			},
			tab2: {
				paragraph1: '维生素D2泡腾片适宜各年龄段人群食用，特别是需要补充维生素D2的儿童、孕妇、老年人以及骨质疏松患者等。<br>食用方法简单，只需将泡腾片放入适量温水中，待其完全溶解后即可饮用。<br>建议每日一片，以满足身体对维生素D2的需求。',
				paragraph2: '金手宝维生素D2泡腾片充分考虑了不同年龄段人群的需求，采用科学配方和工艺设计，确保产品适合各年龄段人群食用。<br>无论是儿童、青少年、成年人还是老年人，都能通过这款产品获得充足的维生素D2，满足身体健康的需求。'
			}
		}
	})

// 视频播放器引用
const videoPlayer = ref(null)

// 切换tab方法
const switchTab = (index) => {
  data.activeTab = index
}

// 鼠标悬浮事件
const onMouseEnter = () => {
  if (!data.isPlaying) {
    // 悬浮时开始播放
    togglePlay()
  }
}

const onMouseLeave = () => {
  if (data.isPlaying) {
    // 离开时暂停播放
    togglePlay()
  }
}

// 播放/暂停切换
const togglePlay = () => {
  if (videoPlayer.value) {
    if (data.isPlaying) {
      videoPlayer.value.pause()
    } else {
      // 确保在所有平台上都能播放
      const playPromise = videoPlayer.value.play()
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log('视频播放失败:', error)
          // 如果自动播放失败，可以显示播放按钮
        })
      }
    }
    data.isPlaying = !data.isPlaying
  }
}

// 小屏切换
const toggleSmallScreen = () => {
  if (data.isFullscreen) {
    if (document.exitFullscreen) {
      document.exitFullscreen()
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen()
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen()
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen()
    }
    data.isFullscreen = false
  }
}

// 全屏切换
const toggleFullScreen = () => {
  const videoContainer = document.querySelector('.video-container')
  if (!data.isFullscreen) {
    if (videoContainer.requestFullscreen) {
      videoContainer.requestFullscreen()
    } else if (videoContainer.webkitRequestFullscreen) {
      videoContainer.webkitRequestFullscreen()
    } else if (videoContainer.mozRequestFullScreen) {
      videoContainer.mozRequestFullScreen()
    } else if (videoContainer.msRequestFullscreen) {
      videoContainer.msRequestFullscreen()
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen()
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen()
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen()
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen()
    }
  }
}

// 监听全屏状态变化
const handleFullscreenChange = () => {
  data.isFullscreen = !!(
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.mozFullScreenElement ||
    document.msFullscreenElement
  )
}

// 快退10秒
const seekBackward = () => {
  if (videoPlayer.value) {
    videoPlayer.value.currentTime = Math.max(0, videoPlayer.value.currentTime - 10)
  }
}

// 快进10秒
const seekForward = () => {
  if (videoPlayer.value) {
    videoPlayer.value.currentTime = Math.min(data.duration, videoPlayer.value.currentTime + 10)
  }
}

// 点击进度条跳转
const seekTo = (event) => {
  if (videoPlayer.value && data.duration > 0) {
    const rect = event.currentTarget.getBoundingClientRect()
    const clickX = event.clientX - rect.left
    const percentage = clickX / rect.width
    videoPlayer.value.currentTime = percentage * data.duration
  }
}

// 更新播放进度
const updateProgress = () => {
  if (videoPlayer.value) {
    data.currentTime = videoPlayer.value.currentTime
    data.progressPercentage = (data.currentTime / data.duration) * 100
  }
}

// 更新视频总时长
const updateDuration = () => {
  if (videoPlayer.value) {
    data.duration = videoPlayer.value.duration
  }
}

// 视频播放结束
const onVideoEnded = () => {
  data.isPlaying = false
  data.currentTime = 0
  data.progressPercentage = 0
}

// 格式化时间显示
const formatTime = (time) => {
  if (isNaN(time)) return '00:00'
  const minutes = Math.floor(time / 60)
  const seconds = Math.floor(time % 60)
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
}

// 组件挂载时添加事件监听
onMounted(() => {
  document.addEventListener('fullscreenchange', handleFullscreenChange)
  document.addEventListener('webkitfullscreenchange', handleFullscreenChange)
  document.addEventListener('mozfullscreenchange', handleFullscreenChange)
  document.addEventListener('MSFullscreenChange', handleFullscreenChange)
  
  // 检测是否为移动设备
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
  
  // 页面加载完成后自动播放视频
  setTimeout(() => {
    if (videoPlayer.value) {
      // 移动设备自动播放
      if (isMobile) {
        videoPlayer.value.muted = true
        videoPlayer.value.play().then(() => {
          data.isPlaying = true
        }).catch(error => {
          console.log('移动端自动播放失败:', error)
        })
      } else {
        // 桌面端保持原有逻辑
        videoPlayer.value.play()
        data.isPlaying = true
      }
    }
  }, 500) // 延迟500ms确保视频元素已加载
})

// 组件卸载时移除事件监听
onUnmounted(() => {
  document.removeEventListener('fullscreenchange', handleFullscreenChange)
  document.removeEventListener('webkitfullscreenchange', handleFullscreenChange)
  document.removeEventListener('mozfullscreenchange', handleFullscreenChange)
  document.removeEventListener('MSFullscreenChange', handleFullscreenChange)
  
  // 离开页面时停止视频播放
  if (videoPlayer.value) {
    videoPlayer.value.pause()
    isPlaying.value = false
  }
})
</script>

<style lang="scss" scoped>
.product-container {
  padding: 0;
  min-height: 100vh;
  background-color: #f5f5f5;
  margin-top: 60px;
}

.product-bg {
  height: 45vh;
  // background-image: url('@/static/productBg.png');
  // background-position: center;
  background-repeat: no-repeat;
  background-color: transparent;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
}

@media (min-width: 1200px) {
  .product-bg {
    height: 60vh;
  }
}

@media (min-width: 1600px) {
  .product-bg {
    height: 70vh;
  }
}

  .product-text {
    position: absolute;
    top: 50px;
    text-align: center;
    z-index: 2;
  }

  // 手机端文字位置调整
  @media (max-width: 768px) {
  .product-text {
    top: 3rem;
  }
  }

  @media (max-width: 480px) {
  .product-text {
    top: 25px;
  }
  }

.product-title {
  font-size: 1.1rem;
  font-weight: bold;
  color: #333;
  margin: 0 0 5px 0;
  font-family: 'Arial Black', Arial, sans-serif;
}

.product-subtitle {
  font-size: 0.6rem;
  color: #999;
  margin: 0;
}

@media (min-width: 1200px) {
  .product-title {
    font-size: 1.6rem !important;
  }
  
  .product-subtitle {
    font-size: 1.0rem !important;
  }
}

@media (min-width: 1600px) {
  .product-title {
    font-size: 1.6rem !important;
  }
  
  .product-subtitle {
    font-size: 1rem !important;
  }
}

  .product-video-player {
    margin-top: 200px;
    width: 80%;
    max-width: 100%;
    max-height: 100%;
  }

  @media (min-width: 1200px) {
    .product-video-player {
      margin-top: 220px !important;
    }
  }

  @media (min-width: 1600px) {
    .product-video-player {
      margin-top: 240px !important;
    }
  }

  .video-container {
    background: transparent;
    border-radius: 25px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    transition: all 0.3s ease;
	margin-top: 1rem;
  }

  @media (min-width: 1200px) {
    .video-container {
      width: 100%;
      max-width: 1200px;
      margin: 2rem auto;
    }
  }

  @media (min-width: 1600px) {
    .video-container {
      width: 100%;
      max-width: 1400px;
      margin: 2rem auto;
    }
  }

  .video-container.fullscreen {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    z-index: 9999;
    border-radius: 0;
    background: #000;
  }

  .video-container.fullscreen .video-header {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    background: rgba(0, 0, 0, 0.8);
    z-index: 10;
  }

  .video-container.fullscreen .video-controls-bottom {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    background: rgba(0, 0, 0, 0.8);
    padding: 1rem 1.5rem;
    justify-content: center;
    z-index: 10;
  }

  .video-container.fullscreen .video-content {
    height: calc(100vh - 140px);
    margin-top: 60px;
  }

  .video-container.fullscreen .video-element {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .video-container.fullscreen .video-controls-bottom .control-btn {
    margin-left: 0;
  }

  .video-container.fullscreen .video-controls-bottom .progress-container {
    flex: 1;
    max-width: 400px;
    margin: 0 1rem;
  }

  .video-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.8rem 2rem;
    background: transparent;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    z-index: 10;
  }

  .video-title {
    color: #fff;
    font-size: 0.6rem;
    margin: 0;
    font-weight: 600;
  }

  .video-controls-top {
    display: flex;
    gap: 0.1rem;
  }

  .screen-btn {
    background: transparent;
    border: none;
    color: #fff;
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 5px;
    transition: background-color 0.3s ease;
  }

  .screen-icon {
    width: 15px;
    height: 15px;
    object-fit: contain;
  }

  .video-content {
    position: relative;
    width: 100%;
    height: 600px;
    cursor: pointer;
  }

  @media (min-width: 1200px) {
    .video-content {
      height: 80vh;
      min-height: 600px;
      max-height: 900px;
    }
  }

  @media (min-width: 1600px) {
    .video-content {
      height: 85vh;
      min-height: 700px;
      max-height: 1200px;
    }
  }

  .video-element {
    width: 100%;
    height: 100%;
    object-fit: cover;
    margin: 0;
    padding: 0;
  }

  .video-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 1;
    transition: opacity 0.3s ease;
  }

  .play-button {
    width: 100%;
    height: 100%;
    background: transparent;
    border-radius: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .play-icon {
    width: 32px;
    height: 32px;
    object-fit: contain;
  }

  .video-controls-bottom {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding: 0.1rem 1rem;
    background: rgba(0, 0, 0, 0.8);
    gap: 0.4rem;
    position: relative;
    width: 100%;
    z-index: 20;
  }

  .control-btn {
    background: transparent;
    border: none;
    color: #fff;
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 5px;
    transition: all 0.3s ease;
    font-size: 1.2rem;
    z-index: 25;
    position: relative;
  }

  .control-btn:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  .control-icon {
    width: 16px;
    height: 16px;
    object-fit: contain;
  }

  .play-pause {
    font-size: 1.5rem;
  }

  .progress-container {
    flex: 1;
    margin: 0 2rem;
    margin-right: 3rem;
    z-index: 25;
    position: relative;
  }

  .progress-bar {
    position: relative;
    height: 3px;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 1.5px;
    cursor: pointer;
  }

  .progress-bg {
    width: 100%;
    height: 100%;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 1.5px;
  }

  .progress-fill {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    background: #72B84A;
    border-radius: 1.5px;
    transition: width 0.1s ease;
  }

  .time-display {
    position: absolute;
    top: 2rem;
    left: 10rem;
    right: 4rem;
    display: flex;
    justify-content: space-between;
    font-size: 0.4rem;
    color: rgba(255, 255, 255, 0.6);
    font-family: monospace;
  }

  // 手机端视频位置调整
  @media (max-width: 768px) {
    .product-video-player {
      margin-top: 6rem;
      width: 85%;
    }

    .video-content {
      height: 235px;
    }

    .video-header {
      padding: 0.6rem 1.5rem;
    }

    .video-title {
      font-size: 0.6rem;
    }

    .video-controls-bottom {
      padding: 0.1rem 1rem;
      gap: 0.4rem;
      background: rgba(0, 0, 0, 0.8);
      position: relative;
      width: 100%;
    }

    .progress-bar {
      height: 3px;
      border-radius: 1.5px;
    }

    .progress-bg {
      border-radius: 1.5px;
    }

    .progress-fill {
      border-radius: 1.5px;
    }

    .time-display {
      position: absolute;
      top: 1.5rem;
      left: 10rem;
      right: 4rem;
      justify-content: space-between;
      font-size: 0.5rem;
    }

    .control-icon {
      width: 16px;
      height: 16px;
    }

    .play-pause {
      font-size: 1.3rem;
    }

    .time-display {
      font-size: 0.6rem;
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

  @media (max-width: 480px) {
    .product-video-player {
      margin-top: 140px;
      width: 90%;
    }

    .video-content {
      height: 220px;
    }

    .video-header {
      padding: 0.8rem 1.2rem;
    }

    .video-title {
      font-size: 0.8rem;
    }

    .video-controls-bottom {
      padding: 0.6rem 0.8rem;
      gap: 0.3rem;
      background-color: transparent;
      position: relative;
      width: 100%;
    }

    .progress-bar {
      height: 3px;
      border-radius: 1.5px;
    }

    .progress-bg {
      border-radius: 1.5px;
    }

    .progress-fill {
      border-radius: 1.5px;
    }

    .time-display {
      position: absolute;
      top: 4px;
      left: 9rem;
      right: 2rem;
      justify-content: space-between;
      font-size: 0.45rem;
    }

    .control-icon {
      width: 14px;
      height: 14px;
    }

    .play-pause {
      font-size: 1.1rem;
    }

    .time-display {
      font-size: 0.7rem;
    }
  }

.product-table {
  max-width: 1200px;
  margin: 25rem auto 100px auto;
  width: 100%;
}

@media (min-width: 1200px) {
  .product-table {
    margin: 23rem auto 100px auto;
  }
}

@media (min-width: 1600px) {
  .product-table {
    margin: 26rem auto 100px auto;
  }
}

// 手机端适配
@media (max-width: 720px) {
  .product-container {
	overflow-x: hidden;
	width: 100%;
  }

  .video-overlay {
    display: none !important;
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

  .content-item p {
    font-size: 0.8rem !important;
    line-height: 1.6;
    padding: 0 1rem;
    text-align: justify;
    word-break: keep-all;
    text-justify: inter-ideograph;
  }

  .content-item p[style*="margin-top: 0.5rem"] {
    margin-top: 0.2rem !important;
  }

  .content-item p[style*="margin-top: 2rem"] {
    margin-top: 1rem !important;
  }

  .content-bg-image {
    width: 100%;
    height: auto;
    object-fit: contain;
    margin-top: 1rem;
    display: block;
    transition: transform 0.6s ease;
    cursor: pointer;
  }

  .content-bg-image:hover {
    transform: scale(1.05) translateZ(0);
  }

  .content-bg-image:active {
    transform: scale(1.08) translateZ(0);
  }

  .home-footer {
    width: 100%;
    margin-top: 2rem;
  }
}

@media (max-width: 480px) {
  .product-bg {
    height: 20vh;
  }


  .product-title {
    font-size: 1.1rem;
  }

  .product-table {
    margin: 10rem 0 1rem 0;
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
    padding: 0.5rem 0.6rem;
    font-size: 0.65rem;
    min-width: 80px;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .tab-content {
    min-height: 200px;
    padding: 1rem 0;
  }

  .content-item p {
    font-size: 0.8rem !important;
    line-height: 1.6;
    padding: 0 1rem;
    text-align: justify;
    word-break: keep-all;
    text-justify: inter-ideograph;
  }

  .content-item p[style*="margin-top: 0.5rem"] {
    margin-top: 0.1rem !important;
  }

  .content-item p[style*="margin-top: 2rem"] {
    margin-top: 0.8rem !important;
  }

  .content-bg-image {
    width: 100%;
    height: auto;
    object-fit: contain;
    margin-top: 0.5rem;
    display: block;
    transition: transform 0.6s ease;
    cursor: pointer;
  }

  .content-bg-image:hover {
    transform: scale(1.05) translateZ(0);
  }

  .content-bg-image:active {
    transform: scale(1.08) translateZ(0);
  }

  .home-footer {
    width: 100%;
    margin-top: 2rem;
  }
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
  font-size: 0.9rem;
  color: #666;
  border-bottom: 3px solid transparent;
  transition: all 0.3s ease;
  position: relative;
  white-space: nowrap;
  flex-shrink: 0;
  min-width: max-content;
}

@media (min-width: 1200px) {
  .tab-item {
    padding: 1.5rem 4rem;
    font-size: 1.4rem;
  }
}

@media (min-width: 1600px) {
  .tab-item {
    padding: 2rem 4.5rem;
    font-size: 1.3rem;
  }
}

.tab-item::after {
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

.tab-item:hover {
  color: #72B84A;
}

.tab-item.active {
  color: #72B84A;
  font-weight: bold;
}

.tab-item.active::after {
  width: 100px;
}

.tab-content {
  min-height: 300px;
  margin-top: 3rem;
}
.content-item p {
  color:#666666;
  line-height: 1.4rem;
  font-size: 0.7rem;
  text-align: center;
  margin-bottom: 1rem;
}


// PC端文字大小适配
@media (min-width: 992px) {
  .content-item p {
    font-size: 0.8rem;
    line-height: 1.6rem;
  }
  
  // 覆盖内联样式的文字大小
  .content-item p[style*="font-size: 0.4rem"] {
    font-size: 0.8rem !important;
    line-height: 1.8rem !important;
  }
}

@media (min-width: 1200px) {
  .content-item p {
    font-size: 1.1rem;
    line-height: 1.8rem;
  }
  
  // 覆盖内联样式的文字大小
  .content-item p[style*="font-size: 0.4rem"] {
    font-size: 0.9rem !important;
    line-height: 1.8rem !important;
  }
  
  // 增加第二个p元素的顶部间距
  .content-item p[style*="margin-top: 2rem"] {
    margin-top: 3rem !important;
  }
}

@media (min-width: 1600px) {
  .content-item p {
    font-size: 1.1rem;
    line-height: 2rem;
  }
  
  // 覆盖内联样式的文字大小
  .content-item p[style*="font-size: 0.4rem"] {
    font-size: 1rem !important;
    line-height: 2rem !important;
  }
  
  // 增加第二个p元素的顶部间距
  .content-item p[style*="margin-top: 2rem"] {
    margin-top: 3.5rem !important;
  }
}

.content-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  left: 0;
  top:60vh;
}

.content-bg-image {
  width: 100%;
  height: auto;
  object-fit: contain;
  margin-top: 2rem;
  display: block;
  transition: transform 0.6s ease;
  cursor: pointer;
}

.content-bg-image:hover {
  transform: scale(1.05) translateZ(0);
}

.content-bg-image:active {
  transform: scale(1.08) translateZ(0);
}

@media (min-width: 1200px) {
  .content-bg-image {
    width: 100vw;
    margin-left: calc(-50vw + 50%);
    margin-right: calc(-50vw + 50%);
  }
}

@media (min-width: 1600px) {
  .content-bg-image {
    width: 100vw;
    margin-left: calc(-50vw + 50%);
    margin-right: calc(-50vw + 50%);
  }
}

.home-footer {
  width: 100%;
  margin-top: 2rem;
}

</style>