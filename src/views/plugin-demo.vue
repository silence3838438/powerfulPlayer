<template>
  <div class="plugin-demo">
    <ImmersiveMediaGallery
      ref="mediaGalleryRef"
      :categories="data.categories"
      :videos="data.videos"
      :default-category-index="data.initialCategoryIndex"
      header-title="沉浸式音视频插件演示"
      header-subtitle="Immersive Media Player Plugin Demo"
      :items-per-page="9"
      :play-icon="videoPlayerIcons.playIcon"
      video-player-selector="#immersive-video-player"
      :show-q-r-code="true"
      :qr-code-image="data.qrCodeImage"
      qr-code-tip-line1="扫一扫"
      qr-code-tip-line2="体验更多精彩内容"
      @category-change="handleCategoryChange"
      @video-select="handleVideoSelect"
      @page-change="handlePageChange"
    >
      <template #player="{ currentVideo }">
        <div id="immersive-video-player">
          <ImmersiveVideoPlayer
            v-if="data.selectedVideo"
            ref="videoPlayerRef"
            :video-src="data.selectedVideo.src"
            :video-title="data.selectedVideo.title"
            :poster="data.selectedVideo.cover"
            :seek-step="15"
            :autoplay="false"
            :small-screen-icon="videoPlayerIcons.smallScreenIcon"
            :full-screen-icon="videoPlayerIcons.fullScreenIcon"
            :front-icon="videoPlayerIcons.frontIcon"
            :play-icon="videoPlayerIcons.playIcon"
            :pause-icon="videoPlayerIcons.pauseIcon"
            :back-icon="videoPlayerIcons.backIcon"
            @play="handlePlay"
            @pause="handlePause"
            @videoEnded="handleVideoEnded"
            @timeUpdate="handleTimeUpdate"
          />
        </div>
      </template>
    </ImmersiveMediaGallery>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// 从插件导入组件 - 使用DCloud uni_modules规范
import { VideoPlayer as ImmersiveVideoPlayer, MediaGallery as ImmersiveMediaGallery } from '@uni_modules/immersive-media-player/src/index.js'
// 导入图片资源工具函数
import { getImageUrl } from '@/constants'

const videoPlayerRef = ref(null)
const mediaGalleryRef = ref(null)
const route = useRoute()
const router = useRouter()

// 视频播放器图标 CDN 链接
const videoPlayerIcons = {
  smallScreenIcon: getImageUrl('smallScreen.png'),
  fullScreenIcon: getImageUrl('fullScreen.png'),
  frontIcon: getImageUrl('frontVideo.png'),
  playIcon: getImageUrl('playVideo.png'),
  pauseIcon: getImageUrl('pause.png'),
  backIcon: getImageUrl('backVideo.png')
}

const data = reactive({
  // 二维码图片 - 动态生成（初始为空）
  qrCodeImage: '',
  // 当前选中的分类ID
  currentCategoryId: null,
  // 初始分类索引（从URL参数获取）
  initialCategoryIndex: 0,
  categories: [
    {
      id: 1,
      name: '动画短片',
      nameEn: 'Animation',
      image: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
      description: '精选世界顶级的开源动画短片作品集。包括《大兔子邦尼》、《大象之梦》、《辛特尔》、《钢铁之泪》等经典作品，这些动画由Blender基金会等国际知名团队制作，不仅画面精美、制作精良，更蕴含着友谊、勇气、探索等积极主题。'
    },
    {
      id: 2,
      name: '汽车世界',
      nameEn: 'Automotive',
      image: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/VolkswagenGTIReview.jpg',
      description: '专业的汽车评测与赛事精彩集锦。内容涵盖大众GTI深度评测、公牛跑越野赛、千元购车指南等多样化主题。从专业的车型分析到实用的购车建议，从激情四溢的赛事现场到详细的性能测试。'
    },
    {
      id: 3,
      name: '科技生活',
      nameEn: 'Tech & Life',
      image: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg',
      description: '融合科技与生活的多元化视频内容库。精选包括经典动画短片、汽车科技测评、科幻视觉影片等丰富类型。从《辛特尔传奇》的奇幻冒险，到《钢铁之泪》的未来科幻世界。'
    },
    {
      id: 4,
      name: '经典回顾',
      nameEn: 'Classic Review',
      image: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
      description: '精选经典视频作品回顾系列。包含温馨的动画故事、实用的汽车知识、精彩的视觉特效等多样化主题。这些经典内容制作精良、内容通俗易懂、节奏适中，适合全家人一起观看。'
    },
    {
      id: 5,
      name: '音乐世界',
      nameEn: 'Music World',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800',
      description: '精选优质音乐作品集。包含古典音乐、现代流行、爵士乐、轻音乐等多种风格。让音乐陪伴你的每一刻，感受声音的魅力，享受听觉的盛宴。'
    }
  ],
  videos: [
    // 动画短片分类 - 8个视频（使用较小的测试视频，移动端友好）
    {
      id: 1,
      title: '大兔子邦尼 - 经典动画短片',
      titleEn: 'Big Buck Bunny',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4',
      category: '动画短片',
      categoryEn: 'Animation'
    },
    {
      id: 2,
      title: '大象之梦 - 奇幻冒险',
      titleEn: 'Elephants Dream',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_5MB.mp4',
      category: '动画短片',
      categoryEn: 'Animation'
    },
    {
      id: 3,
      title: '辛特尔 - 史诗般的冒险故事',
      titleEn: 'Sintel',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_2MB.mp4',
      category: '动画短片',
      categoryEn: 'Animation'
    },
    {
      id: 4,
      title: '钢铁之泪 - 科幻动画',
      titleEn: 'Tears of Steel',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/TearsOfSteel.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',
      category: '动画短片',
      categoryEn: 'Animation'
    },
    {
      id: 5,
      title: '大兔子邦尼 - 友谊篇',
      titleEn: 'Big Buck Bunny - Friendship',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_30MB.mp4',
      category: '动画短片',
      categoryEn: 'Animation'
    },
    {
      id: 6,
      title: '大象之梦 - 探索篇',
      titleEn: 'Elephants Dream - Exploration',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_5MB.mp4',
      category: '动画短片',
      categoryEn: 'Animation'
    },
    {
      id: 7,
      title: '辛特尔 - 勇气篇',
      titleEn: 'Sintel - Courage',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_10MB.mp4',
      category: '动画短片',
      categoryEn: 'Animation'
    },
    {
      id: 8,
      title: '钢铁之泪 - 未来篇',
      titleEn: 'Tears of Steel - Future',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/TearsOfSteel.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_5MB.mp4',
      category: '动画短片',
      categoryEn: 'Animation'
    },
    // 汽车世界分类 - 8个视频（使用移动端友好的视频源）
    {
      id: 11,
      title: '大众GTI深度评测',
      titleEn: 'Volkswagen GTI Review',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/VolkswagenGTIReview.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4',
      category: '汽车世界',
      categoryEn: 'Automotive'
    },
    {
      id: 12,
      title: '公牛跑越野挑战赛',
      titleEn: 'We Are Going On Bullrun',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/WeAreGoingOnBullrun.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_2MB.mp4',
      category: '汽车世界',
      categoryEn: 'Automotive'
    },
    {
      id: 13,
      title: '大众GTI性能测试',
      titleEn: 'GTI Performance Test',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/VolkswagenGTIReview.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_3MB.mp4',
      category: '汽车世界',
      categoryEn: 'Automotive'
    },
    {
      id: 14,
      title: '公牛跑 - 激情驾驶',
      titleEn: 'Bullrun - Passion Drive',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/WeAreGoingOnBullrun.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_4MB.mp4',
      category: '汽车世界',
      categoryEn: 'Automotive'
    },
    {
      id: 15,
      title: '大众GTI驾驶体验',
      titleEn: 'GTI Driving Experience',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/VolkswagenGTIReview.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_3MB.mp4',
      category: '汽车世界',
      categoryEn: 'Automotive'
    },
    {
      id: 16,
      title: '越野赛事精彩集锦',
      titleEn: 'Off-road Racing Highlights',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/WeAreGoingOnBullrun.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_4MB.mp4',
      category: '汽车世界',
      categoryEn: 'Automotive'
    },
    {
      id: 17,
      title: '性能钢炮全面解析',
      titleEn: 'Hot Hatch Analysis',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/VolkswagenGTIReview.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_3MB.mp4',
      category: '汽车世界',
      categoryEn: 'Automotive'
    },
    {
      id: 18,
      title: '极限赛道挑战',
      titleEn: 'Ultimate Track Challenge',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/WeAreGoingOnBullrun.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_4MB.mp4',
      category: '汽车世界',
      categoryEn: 'Automotive'
    },
    // 科技生活分类 - 8个视频
    {
      id: 21,
      title: '辛特尔传奇 - 科幻冒险',
      titleEn: 'Sintel - Sci-fi Adventure',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4',
      category: '科技生活',
      categoryEn: 'Tech & Life'
    },
    {
      id: 22,
      title: '钢铁之泪 - 未来科幻世界',
      titleEn: 'Tears of Steel - Future World',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/TearsOfSteel.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_3MB.mp4',
      category: '科技生活',
      categoryEn: 'Tech & Life'
    },
    {
      id: 23,
      title: '大象之梦 - 虚拟现实',
      titleEn: 'Elephants Dream - Virtual Reality',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_4MB.mp4',
      category: '科技生活',
      categoryEn: 'Tech & Life'
    },
    {
      id: 24,
      title: '辛特尔 - 数字奇幻',
      titleEn: 'Sintel - Digital Fantasy',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4',
      category: '科技生活',
      categoryEn: 'Tech & Life'
    },
    {
      id: 25,
      title: '钢铁之泪 - 人工智能',
      titleEn: 'Tears of Steel - AI',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/TearsOfSteel.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_3MB.mp4',
      category: '科技生活',
      categoryEn: 'Tech & Life'
    },
    {
      id: 26,
      title: '大象之梦 - 机械奇观',
      titleEn: 'Elephants Dream - Mechanical Wonder',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_4MB.mp4',
      category: '科技生活',
      categoryEn: 'Tech & Life'
    },
    {
      id: 27,
      title: '辛特尔 - 科技与魔法',
      titleEn: 'Sintel - Tech & Magic',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4',
      category: '科技生活',
      categoryEn: 'Tech & Life'
    },
    {
      id: 28,
      title: '钢铁之泪 - 赛博朋克',
      titleEn: 'Tears of Steel - Cyberpunk',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/TearsOfSteel.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_3MB.mp4',
      category: '科技生活',
      categoryEn: 'Tech & Life'
    },
    // 经典回顾分类 - 8个视频
    {
      id: 31,
      title: '大兔子邦尼的冒险',
      titleEn: 'Big Buck Bunny Adventure',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_1MB.mp4',
      category: '经典回顾',
      categoryEn: 'Classic Review'
    },
    {
      id: 32,
      title: '大象之梦经典版',
      titleEn: 'Elephants Dream Classic',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_4MB.mp4',
      category: '经典回顾',
      categoryEn: 'Classic Review'
    },
    {
      id: 33,
      title: '辛特尔 - 经典重温',
      titleEn: 'Sintel - Classic Revisit',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4',
      category: '经典回顾',
      categoryEn: 'Classic Review'
    },
    {
      id: 34,
      title: '钢铁之泪 - 永恒经典',
      titleEn: 'Tears of Steel - Eternal Classic',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/TearsOfSteel.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_3MB.mp4',
      category: '经典回顾',
      categoryEn: 'Classic Review'
    },
    {
      id: 35,
      title: '大兔子邦尼 - 怀旧之作',
      titleEn: 'Big Buck Bunny - Nostalgia',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_1MB.mp4',
      category: '经典回顾',
      categoryEn: 'Classic Review'
    },
    {
      id: 36,
      title: '大象之梦 - 永不褪色',
      titleEn: 'Elephants Dream - Timeless',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_4MB.mp4',
      category: '经典回顾',
      categoryEn: 'Classic Review'
    },
    {
      id: 37,
      title: '辛特尔 - 传奇再现',
      titleEn: 'Sintel - Legend Returns',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4',
      category: '经典回顾',
      categoryEn: 'Classic Review'
    },
    {
      id: 38,
      title: '钢铁之泪 - 回忆录',
      titleEn: 'Tears of Steel - Memoir',
      cover: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/TearsOfSteel.jpg',
      src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_3MB.mp4',
      category: '经典回顾',
      categoryEn: 'Classic Review'
    },
    // 音乐世界分类 - 8个音频（使用公共可访问的测试音频）
    {
      id: 41,
      title: '测试音频 1',
      titleEn: 'Test Audio 1',
      cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
      src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      category: '音乐世界',
      categoryEn: 'Music World'
    },
    {
      id: 42,
      title: '测试音频 2',
      titleEn: 'Test Audio 2',
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
      src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
      category: '音乐世界',
      categoryEn: 'Music World'
    },
    {
      id: 43,
      title: '测试音频 3',
      titleEn: 'Test Audio 3',
      cover: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800',
      src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
      category: '音乐世界',
      categoryEn: 'Music World'
    },
    {
      id: 44,
      title: '测试音频 4',
      titleEn: 'Test Audio 4',
      cover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800',
      src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
      category: '音乐世界',
      categoryEn: 'Music World'
    },
    {
      id: 45,
      title: '测试音频 5',
      titleEn: 'Test Audio 5',
      cover: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800',
      src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
      category: '音乐世界',
      categoryEn: 'Music World'
    },
    {
      id: 46,
      title: '测试音频 6',
      titleEn: 'Test Audio 6',
      cover: 'https://images.unsplash.com/photo-1458560871784-56d23406c091?w=800',
      src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
      category: '音乐世界',
      categoryEn: 'Music World'
    },
    {
      id: 47,
      title: '测试音频 7',
      titleEn: 'Test Audio 7',
      cover: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=800',
      src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
      category: '音乐世界',
      categoryEn: 'Music World'
    },
    {
      id: 48,
      title: '测试音频 8',
      titleEn: 'Test Audio 8',
      cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800',
      src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
      category: '音乐世界',
      categoryEn: 'Music World'
    }
  ],
  selectedVideo: null
})

// 注意：不再手动初始化 selectedVideo，由 MediaGallery 组件的 category-change 事件自动初始化

// 生成二维码URL
const generateQRCodeUrl = (categoryId, videoId) => {
  const baseUrl = window.location.origin + window.location.pathname
  const url = `${baseUrl}#/plugin-demo?categoryId=${categoryId}&videoId=${videoId}`
  const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent(url)
  console.log('📱 生成二维码URL:', url)
  return qrUrl
}

// 事件处理函数
const handleCategoryChange = ({ index, category, videos, defaultVideo }) => {
  console.log('🎯 分类切换:', category.name, '视频数量:', videos.length)
  
  // 保存当前分类ID
  data.currentCategoryId = category.id
  
  if (defaultVideo) {
    console.log('  - 设置默认视频（不自动播放）:', defaultVideo.title)
    console.log('  - 默认视频封面:', defaultVideo.cover)
    
    // 更新选中的视频，但不播放
    data.selectedVideo = defaultVideo
    
    // 更新二维码为当前分类的第一个视频
    data.qrCodeImage = generateQRCodeUrl(category.id, defaultVideo.id)
    console.log('📱 二维码已更新为当前分类的默认视频')
    
    // 停止当前播放
    if (videoPlayerRef.value) {
      videoPlayerRef.value.pause()
    }
  } else if (videos.length > 0) {
    // 兜底逻辑
    data.selectedVideo = videos[0]
    data.qrCodeImage = generateQRCodeUrl(category.id, videos[0].id)
    if (videoPlayerRef.value) {
      videoPlayerRef.value.pause()
    }
  }
}

const handleVideoSelect = (video, autoPlay = true) => {
  console.log('🎵 选择音视频:', video.title)
  console.log('  - 封面:', video.cover)
  console.log('  - 源文件:', video.src)
  console.log('  - 自动播放:', autoPlay)
  
  // 更新选中的视频
  data.selectedVideo = video
  
  // 更新二维码为当前选中的视频
  if (data.currentCategoryId) {
    data.qrCodeImage = generateQRCodeUrl(data.currentCategoryId, video.id)
    console.log('📱 二维码已更新为当前视频')
  }
  
  // 自动播放选中的视频（只有用户主动点击才播放）
  if (autoPlay && videoPlayerRef.value) {
    setTimeout(() => {
      console.log('  - 开始播放...')
      videoPlayerRef.value?.play()
    }, 500) // 延迟500ms确保视频加载完成且滚动到位
  }
}

const handlePageChange = (page) => {
  console.log('页码变化:', page)
}

const handlePlay = () => {
  console.log('视频开始播放')
}

const handlePause = () => {
  console.log('视频暂停')
}

const handleVideoEnded = () => {
  console.log('视频播放结束')
  // 可以在这里实现自动播放下一个视频
}

const handleTimeUpdate = (currentTime) => {
  // console.log('播放进度:', currentTime)
}

// 页面加载前处理URL参数（在组件渲染前）
const categoryId = route.query.categoryId
const videoId = route.query.videoId

if (categoryId && videoId) {
  console.log('🔗 从URL参数加载:', { categoryId, videoId })
  
  // 查找对应的分类
  const categoryIndex = data.categories.findIndex(cat => cat.id === parseInt(categoryId))
  if (categoryIndex !== -1) {
    // 查找对应的视频
    const video = data.videos.find(v => v.id === parseInt(videoId))
    if (video) {
      console.log('✅ 找到对应的分类和视频')
      console.log('  - 分类:', data.categories[categoryIndex].name)
      console.log('  - 视频:', video.title)
      
      // 设置初始分类索引
      data.initialCategoryIndex = categoryIndex
      
      // 设置选中的视频
      data.selectedVideo = video
      data.currentCategoryId = parseInt(categoryId)
      
      // 生成二维码
      data.qrCodeImage = generateQRCodeUrl(categoryId, videoId)
    } else {
      console.warn('⚠️ 未找到对应的视频:', videoId)
      // 生成默认二维码
      data.qrCodeImage = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent(window.location.origin + window.location.pathname + '#/plugin-demo')
    }
  } else {
    console.warn('⚠️ 未找到对应的分类:', categoryId)
    // 生成默认二维码
    data.qrCodeImage = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent(window.location.origin + window.location.pathname + '#/plugin-demo')
  }
} else {
  // 没有URL参数，生成默认二维码（指向当前页面）
  data.qrCodeImage = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent(window.location.origin + window.location.pathname + '#/plugin-demo')
}

// 页面加载完成后的处理
onMounted(() => {
  console.log('📱 页面加载完成')
})
</script>

<style lang="scss" scoped>
.plugin-demo {
  min-height: 100vh;
  background: linear-gradient(180deg, #f0f8ec 0%, #fefefe 30%, #f5f9f7 100%);
  
  // PC端增加左右边距
  @media (min-width: 1200px) {
    padding: 0 5%;
    max-width: 1600px;
    margin: 0 auto;
  }
  
  @media (min-width: 1400px) {
    padding: 0 8%;
  }
}
</style>

