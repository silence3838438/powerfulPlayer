<template>
	<div class="science-container">
		<div :class="data.sections[0].className">
			<div class="science-text">
				<h1 class="science-title" v-html="data.sections[0].title"></h1>
				<p class="science-subtitle" v-html="data.sections[0].subtitle"></p>
			</div>
		</div>
		<div :class="[data.sections[1].className, 'animate-on-scroll']">
			<div v-for="(picture, index) in data.sections[1].items" :key="picture.id" class="science-picture-item"
				:class="{ 'selected': data.selectedVideoIndex === index, 'unselected': data.selectedVideoIndex !== index }">
				<div class="science-picture-wrapper" @click="selectCategory(index)">
					<img :src="picture.src" :alt="picture.alt" class="science-picture" />
					<!-- 分类名称和英文 -->
					<div class="category-title-overlay">
						<div class="category-title-chinese">{{ picture.title }}</div>
						<div class="category-title-english">{{ picture.titleEn }}</div>
					</div>
					<!-- PC端播放暂停按钮 -->
					<div v-if="data.selectedVideoIndex === index" class="pc-play-button">
						<img :src="data.isPlaying ? data.sections[1].icons[0].src : data.sections[1].icons[1].src" alt="播放"
							class="pc-play-icon" />
					</div>
				</div>
				<!-- 当当前选中的分类索引对应这个图片时，显示video-category-section -->
				<div v-if="data.selectedVideoIndex === index" class="video-category-section active"
					:style="{ backgroundImage: `url(${data.sections[1].backgroundImage})` }">
					<div class="category-content">
						<div class="category-text">
							<h2 class="category-title">{{ data.sections[1].items[data.selectedVideoIndex]?.title || '' }}
							</h2>
							<p class="category-subtitle">
								{{ data.sections[1].items[data.selectedVideoIndex]?.titleEn || '' }}</p>
						</div>
						<button class="category-play-btn">
							<img :src="data.isPlaying ? data.sections[1].icons[0].src : data.sections[1].icons[1].src" alt="播放"
								class="category-play-icon" />
						</button>
					</div>
				</div>
			</div>
		</div>
		<VideoPlayer :video-src="data.currentVideo" :video-title="data.currentVideoTitle"
			:poster="data.currentVideoCover" @video-ended="onVideoEnded" @play="onPlay" @pause="onPause"
			@time-update="onTimeUpdate" ref="videoPlayerRef" id="video-player-section" />
		<div class="video-description" v-if="data.currentVideoDescription" :key="`desc-${data.selectedVideoIndex}`">
			<p class="description-text animate-on-scroll" v-html="data.currentVideoDescription"></p>
		</div>
		<div :class="[data.sections[3].className, 'animate-on-scroll']">
			<div class="more-videos-btn">
				<span class="more-videos-text" v-html="data.sections[3].content"></span>
			</div>
		</div>
		<div class="video-grid animate-on-scroll">
			<div v-for="(video, index) in data.filteredVideoList.slice(data.currentPage * 9, data.currentPage * 9 + 9)"
				:key="video.id" class="video-item" @click="selectVideo(video)">
				<div class="video-cover">
					<img :src="video.cover" :alt="video.title" class="cover-image" />
					<div class="play-overlay">
						<div class="play-icon-overlay">
							<img :src="data.isPlaying && data.currentVideoIndex === (data.currentPage * 9 + index) ? data.sections[1].icons[0].src : data.sections[1].icons[1].src"
								alt="播放" class="play-icon-white" />
						</div>
					</div>
				</div>
				<div class="video-title-item">
					{{ video.title }}
				</div>
			</div>
		</div>

		<!-- 视频索引指示器 -->
		<div class="video-index-indicator">
			<div class="page-btn prev-btn" :class="{ 'disabled': data.currentPage === 0 }" @click="prevPage">
				上一页
			</div>
			<div class="index-items">
				<div v-for="pageNum in 3" :key="`page-${pageNum}`" class="index-item"
					:class="{ 'active': data.currentPage === pageNum - 1 }" @click="selectPage(pageNum - 1)">
					{{ String(pageNum).padStart(2, '0') }}
				</div>
			</div>
			<div class="page-btn next-btn" :class="{ 'disabled': data.currentPage >= 2 }" @click="nextPage">
				下一页
			</div>
		</div>

		<!-- 二维码显示区域 -->
		<div v-if="data.showQRCode" class="qr-code-section">
			<div class="qr-code-container">
				<div class="qr-code-wrapper">
					<div class="qr-code-image-container">
						<img :src="data.qrCodeImage" alt="二维码" class="qr-code-image" @longpress="saveQRCode"
							@contextmenu.prevent="saveQRCode" />
					</div>
					<div class="qr-code-tip">
						<div class="qr-code-tip-text">
							<div class="qr-code-tip-line1">扫一扫</div>
							<div class="qr-code-tip-line2">观看更多分类视频</div>
						</div>
					</div>
				</div>
			</div>
		</div>

		<div class="home-footer">
			<Footer :isFixed="false"></Footer>
		</div>
	</div>
</template>

<script setup>
	import {
		ref,
		reactive,
		onMounted,
		onUnmounted
	} from 'vue'
	import Footer from '@/components/footer/index.vue'
	import VideoPlayer from '@/components/video-player/index.vue'
	import {
		getImageUrl,
		getVideoUrl,
		getVideoCoverUrl
	} from '@/constants'

	// ============ 统一数据管理 ============
	const data = reactive({
		// 页面内容区块（统一格式，便于API返回）
		sections: [
			// 1. 顶部标题区
			{
				type: 'pageHeader',
				className: 'science-bg',
				title: '大成科普',
				subtitle: 'SCIENCE POPULARIZATION',
				content: '',
				backgroundImage: '',
				items: [],
				icons: []
			},
			// 2. 分类图片区
			{
				type: 'categoryPictures',
				className: 'science-pictures',
				title: '',
				subtitle: '',
				content: '',
				backgroundImage: getImageUrl('kepuPaopao.png'),
				items: [
					{ id: 1, src: getImageUrl('kepu1.png'), alt: '科普图片1', category: '儿童', categoryEn: 'Children', title: '儿童', titleEn: 'Children' },
					{ id: 2, src: getImageUrl('kepu2.png'), alt: '科普图片2', category: '孕妇', categoryEn: 'Pregnant Women', title: '孕妇', titleEn: 'Pregnant Woman' },
					{ id: 3, src: getImageUrl('kepu3.png'), alt: '科普图片3', category: '成年人', categoryEn: 'Adults', title: '成年人', titleEn: 'Adults' },
					{ id: 4, src: getImageUrl('kepu4.png'), alt: '科普图片4', category: '老年', categoryEn: 'Old Age', title: '老年', titleEn: 'Old Age' }
				],
				icons: [
					{ id: 1, src: getImageUrl('pause.png'), alt: '暂停' },
					{ id: 2, src: getImageUrl('playVideo.png'), alt: '播放' }
				]
			},
			// 3. 分类视频描述
			{
				type: 'categoryDescriptions',
				className: '',
				title: '',
				subtitle: '',
				content: '',
				backgroundImage: '',
				items: [
					{ id: 1, category: '儿童', description: '儿童的健康成长是每个家庭最关心的问题。维生素D在儿童生长发育、免疫力提升、骨骼健康等方面发挥着重要作用。研究表明，维生素D不仅能促进钙的吸收，还能辅助治疗多种儿童常见疾病，如过敏性紫癜、哮喘、特应性皮炎等。科学补充维生素D，为孩子的健康成长保驾护航。' },
					{ id: 2, category: '孕妇', description: '维生素D对孕妇的健康和胎儿的正常发育至关重要。它能显著促进钙的吸收，有效预防孕妇因钙流失而出现的抽筋、骨质疏松等问题，并为胎儿骨骼和牙齿的构建提供坚实基础，降低宝宝未来患佝偻病的风险。此外，充足的维生素D还有助于调节免疫功能，可能降低妊娠期糖尿病、先兆子痫和早产等并发症的风险。' },
					{ id: 3, category: '成年人', description: '维生素D是维持成年人整体健康不可或缺的营养素。它最核心的作用是促进钙质吸收，是强健骨骼和牙齿的基石，能有效预防骨质疏松症和骨折风险。此外，它还在调节免疫功能中扮演关键角色，帮助身体抵御感染。近年研究还发现，充足的维生素D水平与维持良好心情、支持肌肉功能、以及可能降低某些慢性疾病（如心血管疾病、自身免疫性疾病）的风险相关。' },
					{ id: 4, category: '老年', description: '维生素D是维持晚年健康和生活质量的关键营养素。它通过强力促进钙吸收，直接对抗因年龄增长导致的骨量流失，是预防和延缓骨质疏松症、降低骨折风险的核心保障。同时，维生素D对增强肌力、维持身体平衡至关重要，能显著减少因肌肉无力导致的跌倒意外。此外，它还能有效调节免疫功能，帮助老年人抵御感染，并与维护认知健康、降低某些慢性病风险相关。由于老年人皮肤合成维生素D的效率大幅降低且日常摄入常不足，在医生指导下进行科学补充显得尤为重要。' }
				],
				icons: []
			},
			// 4. 更多视频分割线
			{
				type: 'divider',
				className: 'divider-line',
				title: '',
				subtitle: '',
				content: '更多相关视频',
				backgroundImage: '',
				items: [],
				icons: []
			}
		],

		// 视频列表数据
		videoList: [
			// 儿童分类 - 9个视频
			{
				id: 1,
				title: '维生素D对小儿过敏性紫癜疗效研究',
				titleEn: 'Children Vitamin D Supplementation',
				cover: getVideoCoverUrl('children1_cover.jpg'),
				src: getVideoUrl('category-children1.mp4'),
				category: '儿童',
				categoryEn: 'Children'
			},
			{
				id: 2,
				title: '儿童毛细支气管炎治疗新视角：维生素D的关键作用',
				titleEn: 'Children Growth and Development',
				cover: getVideoCoverUrl('children2_cover.jpg'),
				src: getVideoUrl('category-children2.mp4'),
				category: '儿童',
				categoryEn: 'Children'
			},
			{
				id: 3,
				title: '维生素D：肥胖儿童糖脂代谢的“守护者”',
				titleEn: 'Children Nutritional Needs',
				cover: getVideoCoverUrl('children3_cover.jpg'),
				src: getVideoUrl('category-children3.mp4'),
				category: '儿童',
				categoryEn: 'Children'
			},
			{
				id: 4,
				title: '维生素D对儿童特应性皮炎的影响',
				titleEn: 'Children Immunity Enhancement',
				cover: getVideoCoverUrl('children4_cover.jpg'),
				src: getVideoUrl('category-children4.mp4'),
				category: '儿童',
				categoryEn: 'Children'
			},
			{
				id: 5,
				title: '维生素D——肥胖儿童脂肪肝的隐形守护者',
				titleEn: 'Children Bone Development',
				cover: getVideoCoverUrl('children5_cover.jpg'),
				src: getVideoUrl('category-children5.mp4'),
				category: '儿童',
				categoryEn: 'Children'
			},
			{
				id: 6,
				title: '维生素D辅助治疗儿童癫痫共病多动障碍',
				titleEn: 'Children Vision Protection',
				cover: getVideoCoverUrl('children6_cover.jpg'),
				src: getVideoUrl('category-children6.mp4'),
				category: '儿童',
				categoryEn: 'Children'
			},
			{
				id: 7,
				title: '维生素D联合细菌溶解产物胶囊治疗小儿咳嗽变异性哮喘',
				titleEn: 'Children Mental Health',
				cover: getVideoCoverUrl('children7_cover.jpg'),
				src: getVideoUrl('category-children7.mp4'),
				category: '儿童',
				categoryEn: 'Children'
			},
			{
				id: 8,
				title: '儿童保健身高促进治疗',
				titleEn: 'Children Motor Development',
				cover: getVideoCoverUrl('children8_cover.jpg'),
				src: getVideoUrl('category-children8.mp4'),
				category: '儿童',
				categoryEn: 'Children'
			},
			{
				id: 9,
				title: '维生素D在儿童哮喘治疗中的神奇作用',
				titleEn: 'Children Sleep Management',
				cover: getVideoCoverUrl('children9_cover.jpg'),
				src: getVideoUrl('category-children9.mp4'),
				category: '儿童',
				categoryEn: 'Children'
			},
			{
				id: 9.5,
				title: '维生素D助力儿童呼吸健康',
				titleEn: 'Children Health Management',
				cover: getVideoCoverUrl('children10_cover.jpg'),
				src: getVideoUrl('category-children10.mp4'),
				category: '儿童',
				categoryEn: 'Children'
			},

			// 孕妇分类 - 3个视频
			{
				id: 10,
				title: '孕期维生初产妇的"隐形护盾"如何击退子痫危机?',
				titleEn: 'Vitamin D and Pregnancy Health',
				cover: getVideoCoverUrl('preganent_cover1.jpg'),
				src: getVideoUrl('category-pregnant1.mp4'),
				category: '孕妇',
				categoryEn: 'Pregnant Women'
			},
			{
				id: 11,
				title: '维生素D：孕前糖尿病孕妇的围产健康密钥',
				titleEn: 'Pregnancy Weight Management',
				cover: getVideoCoverUrl('preganent_cover2.jpg'),
				src: getVideoUrl('category-pregnant2.mp4'),
				category: '孕妇',
				categoryEn: 'Pregnant Women'
			},
			{
				id: 12,
				title: '维生素D改善孕期胆汁淤积症',
				titleEn: 'Pregnancy Exercise Guidance',
				cover: getVideoCoverUrl('preganent_cover3.jpg'),
				src: getVideoUrl('category-pregnant3.mp4'),
				category: '孕妇',
				categoryEn: 'Pregnant Women'
			},
		{
			id: 12.5,
			title: '维生素D助力子痫前期治疗 -- 母婴!安全新突破',
			titleEn: 'Vitamin D Supplementation During Pregnancy',
			cover: getVideoCoverUrl('preganent_cover4.jpg'),
			src: getVideoUrl('category-pregnant4.mp4'),
				category: '孕妇',
				categoryEn: 'Pregnant Women'
			},

			// 成年人分类 - 11个视频
			{
				id: 13,
				title: '补充维生素D治疗对糖尿病足溃疡患者的影响',
				titleEn: 'Adults Vitamin D Requirements',
				cover: getVideoCoverUrl('audit_cover1.jpg'),
				src: getVideoUrl('category-adult1.mp4'),
				category: '成年人',
				categoryEn: 'Adults'
			},
			{
				id: 14,
				title: '维生素D助力慢性鼻-鼻窦炎治疗',
				titleEn: 'Adults Bone Health',
				cover: getVideoCoverUrl('audit_cover2.jpg'),
				src: getVideoUrl('category-adult2.mp4'),
				category: '成年人',
				categoryEn: 'Adults'
			},
			{
				id: 15,
				title: '维生素D对于卒中后抑郁伴睡眠障碍患者的治疗影响',
				titleEn: 'Adults Endocrine Regulation',
				cover: getVideoCoverUrl('audit_cover3.jpg'),
				src: getVideoUrl('category-adult3.mp4'),
				category: '成年人',
				categoryEn: 'Adults'
			},
			{
				id: 16,
				title: '口服维生素D治疗飞秒激光辅助LASIK术后干眼',
				titleEn: 'Adults Immunity Enhancement',
				cover: getVideoCoverUrl('audit_cover4.jpg'),
				src: getVideoUrl('category-adult4.mp4'),
				category: '成年人',
				categoryEn: 'Adults'
			},
			{
				id: 17,
				title: '维生素D如何帮助改善多囊卵巢综合征（PCOS）?',
				titleEn: 'Adults Cardiovascular Health',
				cover: getVideoCoverUrl('audit_cover5.jpg'),
				src: getVideoUrl('category-adult5.mp4'),
				category: '成年人',
				categoryEn: 'Adults'
			},
			{
				id: 18,
				title: '维生素D联合治疗绝经综合征的疗效',
				titleEn: 'Adults Skin Care',
				cover: getVideoCoverUrl('audit_cover6.jpg'),
				src: getVideoUrl('category-adult6.mp4'),
				category: '成年人',
				categoryEn: 'Adults'
			},
			{
				id: 19,
				title: '联合维生素D治疗——减低子宫肌瘤术后复发的"双剑合璧"',
				titleEn: 'Adults Mental Health',
				cover: getVideoCoverUrl('audit_cover7.jpg'),
				src: getVideoUrl('category-adult7.mp4'),
				category: '成年人',
				categoryEn: 'Adults'
			},
			{
				id: 20,
				title: '维生素D在慢性肾炎治疗中的影响',
				titleEn: 'Adults Exercise Guidance',
				cover: getVideoCoverUrl('audit_cover8.jpg'),
				src: getVideoUrl('category-adult8.mp4'),
				category: '成年人',
				categoryEn: 'Adults'
			},
			{
				id: 21,
				title: '维生素D：慢阻肺患者的"隐形守护者"',
				titleEn: 'Adults Nutritional Supplementation',
				cover: getVideoCoverUrl('audit_cover9.jpg'),
				src: getVideoUrl('category-adult9.mp4'),
				category: '成年人',
				categoryEn: 'Adults'
			},
			{
				id: 22,
				title: '维生素D辅助治疗子宫内膜息肉',
				titleEn: 'Adults Sleep Management',
				cover: getVideoCoverUrl('audit_cover10.jpg'),
				src: getVideoUrl('category-adult10.mp4'),
				category: '成年人',
				categoryEn: 'Adults'
			},
			{
				id: 23,
				title: '维生素D对于不孕患者的"妊娠助力"',
				titleEn: 'Adults Stress Management',
				cover: getVideoCoverUrl('audit_cover11.jpg'),
				src: getVideoUrl('category-adult11.mp4'),
				category: '成年人',
				categoryEn: 'Adults'
			},

			// 老年分类 - 4个视频
			{
				id: 24,
				title: '维生素D联合益生菌治疗老年痴呆',
				titleEn: 'Elderly Vitamin D Supplementation',
				cover: getVideoCoverUrl('oldman_cover1.jpg'),
				src: getVideoUrl('category-oldMan1.mp4'),
				category: '老年',
				categoryEn: 'Old Age'
			},
			{
				id: 25,
				title: '补充维生素D对支气管扩张患者的影响',
				titleEn: 'Elderly Bone Health',
				cover: getVideoCoverUrl('oldman_cover2.jpg'),
				src: getVideoUrl('category-oldMan2.mp4'),
				category: '老年',
				categoryEn: 'Old Age'
			},
			{
				id: 26,
				title: '维生素D：腹泻型肠易激综合征的"隐形守护者"',
				titleEn: 'Elderly Cardiovascular Care',
				cover: getVideoCoverUrl('oldman_cover3.jpg'),
				src: getVideoUrl('category-oldMan3.mp4'),
				category: '老年',
				categoryEn: 'Old Age'
			},
			{
				id: 27,
				title: '维生素Ｄ对老年慢性肌肉骨骼疼痛患者抑郁症状的影响',
				titleEn: 'Elderly Cognitive Function',
				cover: getVideoCoverUrl('oldman_cover4.jpg'),
				src: getVideoUrl('category-oldMan4.mp4'),
				category: '老年',
				categoryEn: 'Old Age'
			}
		],
		// 视频播放相关数据
		isPlaying: false,
		currentVideo: getVideoUrl('category-children1.mp4'),
		currentVideoTitle: '维生素D对小儿过敏性紫癜疗效研究',
		currentVideoCover: getVideoCoverUrl('children1_cover.jpg'),
		// 当前分类数据
		currentCategory: '儿童',
		currentCategoryEn: 'Children',
		// 当前视频标题数据
		currentVideoTitleDisplay: '维生素D对小儿过敏性紫癜疗效研究',
		currentVideoTitleEn: 'Children Vitamin D Supplementation',
		// 当前选中的视频索引
		currentVideoIndex: 0,
		// 当前选中的视频索引（用于science-pictures显示）
		selectedVideoIndex: 0,
		// 当前选中的分类索引
		currentCategoryIndex: 0,
		// 当前页码（0, 1, 2 对应 01, 02, 03）
		currentPage: 0,
		// 过滤后的视频列表
		filteredVideoList: [],
		// 二维码相关数据
		showQRCode: false,
		qrCodeImage: '', // 动态生成，初始为空
		qrCodeUrl: '',
	// 当前页面的基础URL
	baseUrl: window.location.origin
	})

	// 初始化当前视频描述（从sections[2]获取）
	data.currentVideoDescription = data.sections[2].items[0].description

	// 视频播放器引用
	const videoPlayerRef = ref(null)

	// 视频事件处理函数
	const onVideoEnded = () => {
		console.log('视频播放结束')
		data.isPlaying = false
	}

	const onPlay = () => {
		console.log('视频开始播放')
		data.isPlaying = true
	}

	const onPause = () => {
		console.log('视频暂停')
		data.isPlaying = false
	}

	const onTimeUpdate = (currentTime) => {
		console.log('视频时间更新:', currentTime)
	}

	// 切换播放/暂停
	const togglePlay = () => {
		if (videoPlayerRef.value) {
			if (data.isPlaying) {
				videoPlayerRef.value.pause()
			} else {
				videoPlayerRef.value.play()
			}
		}
	}

	// 生成分类对应的二维码URL
	const generateQRCodeForCategory = (category, categoryIndex) => {
		// 构建跳转到大成科普页面并自动选择分类的URL
		// 使用hash路由格式
		let targetUrl
		if (data.baseUrl.includes('localhost') || data.baseUrl.includes('127.0.0.1')) {
			// 本地开发环境
			targetUrl = `${data.baseUrl}/#/science?category=${categoryIndex}`
		} else {
			// 生产环境，确保使用正确的域名
			targetUrl = `${data.baseUrl}/#/science?category=${categoryIndex}`
		}

		console.log('生成二维码URL:', targetUrl)
		console.log('当前baseUrl:', data.baseUrl)

		// 使用在线二维码生成API动态生成二维码图片
		// 使用qrserver.com API生成二维码，支持不同尺寸
		const qrCodeApiUrl =
			`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(targetUrl)}&format=png&ecc=M&margin=10&color=000000&bgcolor=FFFFFF`

		data.qrCodeUrl = targetUrl
		data.qrCodeImage = qrCodeApiUrl

		console.log('生成的二维码图片URL:', qrCodeApiUrl)
		console.log('二维码包含的URL:', targetUrl)
	}

	// 选择分类
	const selectCategory = (categoryIndex) => {
		console.log('选择分类:', categoryIndex)
		const selectedPicture = data.sections[1].items[categoryIndex]
		if (!selectedPicture) {
			console.error('选中的图片不存在')
			return
		}
		
		// 停止当前播放的视频
		if (videoPlayerRef.value) {
			videoPlayerRef.value.pause()
		}
		data.isPlaying = false
		
		// 更新当前选中的分类索引
		data.currentCategoryIndex = categoryIndex
		data.selectedVideoIndex = categoryIndex
		
		// 更新当前视频描述
		data.currentVideoDescription = data.sections[2].items[categoryIndex]?.description || ''
		console.log('更新视频描述 - categoryIndex:', categoryIndex)
		console.log('更新视频描述 - currentVideoDescription:', data.currentVideoDescription)

		// 根据分类筛选视频
		data.filteredVideoList = data.videoList.filter(video =>
			video.category === selectedPicture.category
		)

		// 重置到第一页
		data.currentPage = 0

		console.log('筛选后的视频列表:', data.filteredVideoList)
		console.log('当前分类:', selectedPicture.category, selectedPicture.categoryEn)

		// 生成分类对应的二维码URL
		generateQRCodeForCategory(selectedPicture.category, categoryIndex)

		// 显示二维码
		data.showQRCode = true

		// 默认选中第一个视频，但不自动播放
		if (data.filteredVideoList.length > 0) {
			const firstVideo = data.filteredVideoList[0]
			data.currentVideo = firstVideo.src
			data.currentVideoTitle = firstVideo.title
			data.currentVideoCover = firstVideo.cover
			data.currentCategory = firstVideo.category
			data.currentCategoryEn = firstVideo.categoryEn
			data.currentVideoTitleDisplay = firstVideo.title
			data.currentVideoTitleEn = firstVideo.titleEn
			data.currentVideoIndex = 0

			// 加载视频但不播放
			if (videoPlayerRef.value) {
				videoPlayerRef.value.load()
			}
		} else {
			// 如果没有视频，清空当前视频
			data.currentVideo = ''
			data.currentVideoTitle = ''
			data.currentVideoCover = ''
			data.currentVideoIndex = -1
		}
		
		// 重新初始化滚动动画（延迟执行以确保DOM已更新）
		setTimeout(() => {
			initScrollAnimation()
		}, 50)
	}

	// 播放第一个视频
	const playFirstVideo = () => {
		if (data.filteredVideoList.length > 0) {
			const firstVideo = data.filteredVideoList[0]
			switchVideo(firstVideo)
			// 播放视频
			if (videoPlayerRef.value) {
				videoPlayerRef.value.play()
				data.isPlaying = true
			}
		}
	}

	// 播放当前视频
	const playCurrentVideo = () => {
		if (videoPlayerRef.value && data.currentVideo) {
			videoPlayerRef.value.play()
			data.isPlaying = true
		}
	}

	// 上一页
	const prevPage = () => {
		if (data.currentPage > 0) {
			selectPage(data.currentPage - 1)
		}
	}

	// 下一页
	const nextPage = () => {
		if (data.currentPage < 2) {
			selectPage(data.currentPage + 1)
		}
	}

	// 切换分页（刷新video-grid显示对应页的9个视频）
	const selectPage = (pageIndex) => {
		// 更新当前页码，video-grid会自动刷新显示对应页的视频
		data.currentPage = pageIndex

		// 滚动到video-grid，让视频可见
		setTimeout(() => {
			const videoGrid = document.querySelector('.video-grid')
			const scrollContainer = document.querySelector('.el-main')

			if (videoGrid && scrollContainer) {
				const isMobile = window.innerWidth <= 768
				const headerOffset = isMobile ? 100 : 80

				// 计算video-grid的位置
				const gridRect = videoGrid.getBoundingClientRect()
				const containerRect = scrollContainer.getBoundingClientRect()

				// video-grid在滚动容器内的绝对位置
				const gridAbsoluteTop = scrollContainer.scrollTop + (gridRect.top - containerRect.top)

				// 目标位置 = video-grid位置 - 偏移量
				const targetScroll = Math.max(0, gridAbsoluteTop - headerOffset)

				// 滚动到目标位置
				scrollContainer.scrollTo({
					top: targetScroll,
					behavior: 'smooth'
				})
			}
		}, 100)
	}

	// 选择视频（不自动播放）
	const selectVideo = (video) => {
		console.log('选择视频:', video.title)
		switchVideo(video)

		// 滚动到视频播放区域
		setTimeout(() => {
			const videoPlayerElement = document.getElementById('video-player-section')
			if (videoPlayerElement) {
				const isMobile = window.innerWidth <= 768

				// 移动端：滚动到中间位置
				// PC端：滚动到起始位置（避免遮挡菜单栏）
				videoPlayerElement.scrollIntoView({
					behavior: 'smooth',
					block: 'center'
				})
			}
		}, 200) // 延迟200ms确保视频切换完成
	}

	// 切换播放/暂停状态
	const togglePlayPause = () => {
		if (data.currentVideo) {
			if (data.isPlaying) {
				// 当前正在播放，暂停
				if (videoPlayerRef.value) {
					videoPlayerRef.value.pause()
					data.isPlaying = false
				}
			} else {
				// 当前暂停，开始播放
				if (videoPlayerRef.value) {
					videoPlayerRef.value.play()
					data.isPlaying = true
				}
			}
		} else if (data.filteredVideoList.length > 0) {
			// 如果没有当前视频，播放第一个视频
			playFirstVideo()
		}
	}

	// 切换视频
	const switchVideo = (video) => {
		console.log('切换视频被调用:', video)
		if (!video) {
			console.error('视频对象为空')
			return
		}
		console.log('切换视频:', video.title, '分类:', video.category, video.categoryEn)

		// 检查是否是同一个视频（基于filteredVideoList中的索引）
		const videoIndex = data.filteredVideoList.findIndex(v => v.id === video.id)
		const isSameVideo = data.currentVideoIndex === videoIndex

		data.currentVideo = video.src
		data.currentVideoTitle = video.title
		data.currentVideoCover = video.cover
		data.currentCategory = video.category
		data.currentCategoryEn = video.categoryEn

		// 更新视频标题显示
		data.currentVideoTitleDisplay = video.title
		data.currentVideoTitleEn = video.titleEn

		// 更新当前视频索引（基于filteredVideoList中的索引）
		data.currentVideoIndex = videoIndex

		console.log('当前分类已更新:', data.currentCategory, data.currentCategoryEn)
		console.log('当前视频标题已更新:', data.currentVideoTitleDisplay, data.currentVideoTitleEn)
		console.log('当前视频索引:', data.currentVideoIndex)

		// 使用VideoPlayer组件的方法
		if (videoPlayerRef.value) {
			videoPlayerRef.value.load()

			if (isSameVideo) {
				// 如果是同一个视频，切换播放/暂停状态
				if (data.isPlaying) {
					videoPlayerRef.value.pause()
					data.isPlaying = false
				} else {
					videoPlayerRef.value.play()
					data.isPlaying = true
				}
			} else {
				// 如果是不同视频，加载并自动播放
				data.isPlaying = true
				// 延迟一点时间确保视频加载完成后再播放
				setTimeout(() => {
					if (videoPlayerRef.value) {
						videoPlayerRef.value.play()
					}
				}, 100)
			}
		}
	}

	// 检查URL参数并自动选择分类
	const checkUrlParams = () => {
		console.log('当前URL:', window.location.href)
		console.log('当前hash:', window.location.hash)

		// 解析hash中的参数，格式为 #/science?category=0
		const hashParts = window.location.hash.split('?')
		if (hashParts.length > 1) {
			const urlParams = new URLSearchParams(hashParts[1])
			const categoryParam = urlParams.get('category')
			console.log('解析到的category参数:', categoryParam)

			if (categoryParam !== null) {
				const categoryIndex = parseInt(categoryParam)
				console.log('解析到的categoryIndex:', categoryIndex)
				if (categoryIndex >= 0 && categoryIndex < data.sections[1].items.length) {
					console.log('从URL参数选择分类:', categoryIndex)
					selectCategory(categoryIndex)
					return
				}
			}
		}

		// 如果没有有效的URL参数，默认选择第一个分类
		console.log('没有有效的URL参数，默认选择第一个分类')
		selectCategory(0)
	}

	// 保存二维码到手机
	const saveQRCode = () => {
		if (!data.qrCodeImage) return

		// 创建临时链接下载
		const link = document.createElement('a')
		link.href = data.qrCodeImage
		link.download = `华大康成二维码_${data.sections[1].items[data.selectedCategoryIndex]?.category || '科普'}.png`
		document.body.appendChild(link)
		link.click()
		document.body.removeChild(link)

		// 显示提示信息
		showSaveTip()
	}

	// 显示保存提示
	const showSaveTip = () => {
		// 创建提示元素
		const tip = document.createElement('div')
		tip.textContent = '二维码已保存到手机相册'
		tip.style.cssText = `
			position: fixed;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			background: rgba(0, 0, 0, 0.8);
			color: white;
			padding: 12px 24px;
			border-radius: 8px;
			z-index: 9999;
			font-size: 14px;
			pointer-events: none;
		`
		document.body.appendChild(tip)

		// 2秒后移除提示
		setTimeout(() => {
			if (document.body.contains(tip)) {
				document.body.removeChild(tip)
			}
		}, 2000)
	}

	// ============ 滚动动画 ============
	/**
	 * 初始化滚动动画观察器
	 */
	const initScrollAnimation = () => {
		const observerOptions = {
			threshold: 0,
			rootMargin: '0px 0px 150px 0px' // 提前150px触发动画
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

	// 初始化
	onMounted(() => {
		// 检查URL参数并选择对应分类
		checkUrlParams()

		// 初始化滚动动画
		setTimeout(() => {
			initScrollAnimation()
		}, 100)
	})
</script>


<style lang="scss" scoped>
// 引入独立的大成科普页面样式文件
@use '@/assets/styles/science.scss';
</style>
