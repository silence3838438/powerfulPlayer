<template>
	<div class="science-container">
		<div class="science-bg">
			<div class="science-text">
				<h1 class="science-title" v-html="data.scienceContent.title"></h1>
				<p class="science-subtitle" v-html="data.scienceContent.subtitle"></p>
			</div>
		</div>
		<div class="science-pictures animate-on-scroll">
			<div v-for="(picture, index) in data.sciencePictures" :key="picture.id" class="science-picture-item"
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
						<img :src="data.isPlaying ? data.images.pause : data.images.playVideo" alt="播放"
							class="pc-play-icon" />
					</div>
				</div>
				<!-- 当当前选中的分类索引对应这个图片时，显示video-category-section -->
				<div v-if="data.selectedVideoIndex === index" class="video-category-section active"
					:style="{ backgroundImage: `url(${data.images.kepuPaopao})` }">
					<div class="category-content">
						<div class="category-text">
							<h2 class="category-title">{{ data.sciencePictures[data.selectedVideoIndex]?.title || '' }}
							</h2>
							<p class="category-subtitle">
								{{ data.sciencePictures[data.selectedVideoIndex]?.titleEn || '' }}</p>
						</div>
						<button class="category-play-btn">
							<img :src="data.isPlaying ? data.images.pause : data.images.playVideo" alt="播放"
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
		<div class="divider-line animate-on-scroll">
			<div class="more-videos-btn">
				<span class="more-videos-text" v-html="data.scienceContent.moreVideosText"></span>
			</div>
		</div>
		<div class="video-grid animate-on-scroll">
			<div v-for="(video, index) in data.filteredVideoList.slice(data.currentPage * 9, data.currentPage * 9 + 9)"
				:key="video.id" class="video-item" @click="selectVideo(video)">
				<div class="video-cover">
					<img :src="video.cover" :alt="video.title" class="cover-image" />
					<div class="play-overlay">
						<div class="play-icon-overlay">
							<img :src="data.isPlaying && data.currentVideoIndex === (data.currentPage * 9 + index) ? data.images.pause : data.images.playVideo"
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
		// 图片资源配置
		images: {
			factory1: getImageUrl('knowCompany.png'),
			kepu1: getImageUrl('kepu1.png'),
			kepu2: getImageUrl('kepu2.png'),
			kepu3: getImageUrl('kepu3.png'),
			kepu4: getImageUrl('kepu4.png'),
			posterPic: getImageUrl('aboutUs2.png'),
			dachengVideo: getImageUrl('dachengVideo.mp4'),
			kepuPaopao: getImageUrl('kepuPaopao.png'),
			pause: getImageUrl('pause.png'),
			playVideo: getImageUrl('playVideo.png')
		},

		// 科普图片数据
		sciencePictures: [],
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
	baseUrl: window.location.origin,
		// 大成科普文字内容
		scienceContent: {
			title: '大成科普',
			subtitle: 'SCIENCE POPULARIZATION',
			moreVideosText: '更多相关视频'
		},
		
		// 各分类视频描述（索引对应分类：0-儿童，1-孕妇，2-成年人，3-老年）
		videoDescriptions: [
			'儿童的健康成长是每个家庭最关心的问题。维生素D在儿童生长发育、免疫力提升、骨骼健康等方面发挥着重要作用。研究表明，维生素D不仅能促进钙的吸收，还能辅助治疗多种儿童常见疾病，如过敏性紫癜、哮喘、特应性皮炎等。科学补充维生素D，为孩子的健康成长保驾护航。',
			'维生素D对孕妇的健康和胎儿的正常发育至关重要。它能显著促进钙的吸收，有效预防孕妇因钙流失而出现的抽筋、骨质疏松等问题，并为胎儿骨骼和牙齿的构建提供坚实基础，降低宝宝未来患佝偻病的风险。此外，充足的维生素D还有助于调节免疫功能，可能降低妊娠期糖尿病、先兆子痫和早产等并发症的风险。', // 孕妇分类描述暂时为空
			'维生素D是维持成年人整体健康不可或缺的营养素。它最核心的作用是促进钙质吸收，是强健骨骼和牙齿的基石，能有效预防骨质疏松症和骨折风险。此外，它还在调节免疫功能中扮演关键角色，帮助身体抵御感染。近年研究还发现，充足的维生素D水平与维持良好心情、支持肌肉功能、以及可能降低某些慢性疾病（如心血管疾病、自身免疫性疾病）的风险相关。', // 成年人分类描述暂时为空
			'维生素D是维持晚年健康和生活质量的关键营养素。它通过强力促进钙吸收，直接对抗因年龄增长导致的骨量流失，是预防和延缓骨质疏松症、降低骨折风险的核心保障。同时，维生素D对增强肌力、维持身体平衡至关重要，能显著减少因肌肉无力导致的跌倒意外。此外，它还能有效调节免疫功能，帮助老年人抵御感染，并与维护认知健康、降低某些慢性病风险相关。由于老年人皮肤合成维生素D的效率大幅降低且日常摄入常不足，在医生指导下进行科学补充显得尤为重要。'  // 老年分类描述暂时为空
		],
		
		// 当前显示的视频描述（默认显示儿童分类的描述）
		currentVideoDescription: '儿童的健康成长是每个家庭最关心的问题。维生素D在儿童生长发育、免疫力提升、骨骼健康等方面发挥着重要作用。研究表明，维生素D不仅能促进钙的吸收，还能辅助治疗多种儿童常见疾病，如过敏性紫癜、哮喘、特应性皮炎等。科学补充维生素D，为孩子的健康成长保驾护航。'
	})

	// 初始化图片数据（需要在data定义后进行）
	data.sciencePictures = [{
			id: 1,
			src: data.images.kepu1,
			alt: '科普图片1',
			category: '儿童',
			categoryEn: 'Children',
			title: '儿童',
			titleEn: 'Children'
		},
		{
			id: 2,
			src: data.images.kepu2,
			alt: '科普图片2',
			category: '孕妇',
			categoryEn: 'Pregnant Women',
			title: '孕妇',
			titleEn: 'Pregnant Woman'
		},
		{
			id: 3,
			src: data.images.kepu3,
			alt: '科普图片3',
			category: '成年人',
			categoryEn: 'Adults',
			title: '成年人',
			titleEn: 'Adults'
		},
		{
			id: 4,
			src: data.images.kepu4,
			alt: '科普图片4',
			category: '老年',
			categoryEn: 'Old Age',
			title: '老年',
			titleEn: 'Old Age'
		}
	]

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
		const selectedPicture = data.sciencePictures[categoryIndex]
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
		data.currentVideoDescription = data.videoDescriptions[categoryIndex] || ''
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
				if (categoryIndex >= 0 && categoryIndex < data.sciencePictures.length) {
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
		link.download = `华大康成二维码_${data.sciencePictures[data.selectedCategoryIndex]?.category || '科普'}.png`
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
	.science-container {
		padding: 0;
		min-height: 100vh;
		background-color: #f5f5f5;
		margin-top: 60px;
		padding-top: 0rem;
		display: flex;
		flex-direction: column;
		width: 100%;
		overflow-x: hidden;
	}

	.science-bg {
		height: 15vh;
		min-height: 100px;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		position: relative;
		flex-shrink: 0;
	}

	.science-text {
		position: absolute;
		top: 30px;
		text-align: center;
		z-index: 2;
	}

	.science-title {
		font-size: 1.3rem;
		font-weight: bold;
		color: #333;
		margin: 0 0 5px 0;
		font-family: 'Arial Black', Arial, sans-serif;
	}

	.science-subtitle {
		font-size: 1rem;
		color: #999;
		margin: 1rem 0px 0px 0px;
	}

	// 默认二维码区域样式 - 适用于所有PC端
	.qr-code-section {
		margin: 3rem auto 6rem auto !important;
		max-width: 1200px;
		width: 95%;
		display: flex;
		justify-content: center;
	}

	.qr-code-tip-line1 {
		font-size: 1.5rem;
		color: #6EBA44;
		font-weight: 500;
		letter-spacing: 0.5px;
		margin-bottom: 0.8rem;
	}

	.qr-code-tip-line2 {
		font-size: 1.3rem;
		color: #6f6f6f;
		font-weight: 400;
		letter-spacing: 0.3px;
	}

	@media (min-width: 1200px) {
		.science-title {
			font-size: 1.4rem !important;
		}

		.science-subtitle {
			font-size: 1.1rem !important;
		}

		.science-image {
			margin-top: 270px !important;
		}
	}

	@media (min-width: 1600px) {
		.science-title {
			font-size: 1.6rem !important;
		}

		.science-subtitle {
			font-size: 1rem !important;
		}

		.science-image {
			margin-top: 290px !important;
		}
	}

	.science-image {
		max-width: 100%;
		max-height: 100%;
		object-fit: contain;
		margin-top: 250px;
		width: auto;
		height: auto;
		flex-shrink: 0;
	}


	.science-pictures {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		margin: 0.5rem 2rem 0.5rem 2rem;
		max-width: calc(100vw - 4rem);
		padding: 0;
		flex-shrink: 0;
		width: 100%;
	}

	.video-player {
		margin: 2rem auto;
		width: 100%;
		max-width: 1000px;
		flex-shrink: 0;
		background: transparent;
	}

	.video-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 3rem;
		margin: 2rem auto 0;
		width: 100%;
		max-width: 900px;
		flex-shrink: 0;

	}

	.video-category-section {
		position: absolute;
		top: 90%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 20rem;
		height: 90px;
		/* background-image 通过 :style 动态绑定 */
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
		border-radius: 15px;
		overflow: hidden;
		z-index: 10;
	}

	.category-content {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 100%;
		padding: 0 1rem;
	}

	.category-text {
		display: flex;
		flex-direction: column;
		gap: 0rem;
		align-items: flex-start;
		text-align: left;
	}

	.category-title {
		color: #fff;
		font-size: 1.2rem;
		font-weight: bold;
		margin: 0;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
	}

	.category-subtitle {
		color: #fff;
		font-size: 0.8rem;
		font-weight: normal;
		margin: 0;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
	}

	.category-play-btn {
		background: transparent;
		border: none;
		padding: 0.5rem;
		border-radius: 50%;
		transition: all 0.3s ease;
		margin-right: 0.5rem;
		margin-left: 0.5rem;
	}


	.category-play-icon {
		width: 14px;
		height: 14px;
		object-fit: contain;
	}

	.science-picture-item {
		perspective: 1000px;
		transition: transform 0.3s ease;
		flex: 1;
		height: 6rem;
		position: relative;
		background: transparent;
		// background-color: orange;
	}

	.science-picture-wrapper {
		position: relative;
		width: 100%;
		height: 100%;
		cursor: pointer;
		transition: transform 0.3s ease;

		&:hover {
			transform: scale(1.05);
		}

		&:active {
			transform: scale(0.95);
		}
	}

	// 分类名称覆盖层样式
	.category-title-overlay {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		text-align: center;
		z-index: 2;
		pointer-events: none;
	}

	.category-title-chinese {
		color: white;
		font-size: 1.2rem;
		font-weight: bold;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
		margin-bottom: 0.2rem;
		line-height: 1.2;
	}

	.category-title-english {
		color: white;
		font-size: 0.8rem;
		font-weight: normal;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
		line-height: 1.2;
	}

	// 选中状态的图片样式
	.science-picture-item.selected {
		flex: 0 0 20rem;
		height: 9rem;
	}

	// 未选中状态的图片样式
	.science-picture-item.unselected {
		flex: 0.8;
		height: 9rem;
		opacity: 0.7;
	}

	.science-picture {
		width: 100%;
		height: 100%;
		object-fit: cover;
		border-radius: 15px;
		transition: all 0.3s ease;
		transform-style: preserve-3d;
	}



	.video-description {
		margin: 2rem 2rem;
		max-width: calc(100vw - 4rem);
	}

	.description-text {
		font-size: 0.9rem;
		line-height: 1.4rem;
		color: #666666;
		margin: 0 0 1.2rem 0;
		text-align: center;
	}

	.description-text:last-child {
		margin-bottom: 0;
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

	.divider-line {
		height: 1px;
		background-color: #CFCFCF;
		margin: 2rem auto 0;
		max-width: 1000px;
		width: 100%;
		position: relative;
		display: flex;
		justify-content: center;
		align-items: center;
		flex-shrink: 0;
	}

	.more-videos-btn {
		background-color: #72B84A;
		border-radius: 0.6rem;
		padding: 0.3rem 0.9rem;
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		cursor: pointer;
		transition: all 0.3s ease;
	}

	.more-videos-btn:hover {
		background-color: #5a9a3a;
		transform: translate(-50%, -50%) scale(1.05);
	}

	.more-videos-text {
		color: rgba(255, 255, 255, 0.8);
		font-size: 0.9rem;
		font-weight: 500;
		white-space: nowrap;
		text-align: center;
		display: flex;
		align-items: center;
		justify-content: center;
		height: 100%;
	}

	.video-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.1rem;
		margin: 2rem 4rem;
		max-width: calc(100vw - 8rem);
	}

	// 视频索引指示器
	.video-index-indicator {
		display: flex;
		justify-content: center;
		align-items: center;
		margin: 2rem 0;
		gap: 1rem;
	}

	// 分页按钮样式
	.page-btn {
		padding: 0.5rem 1rem;
		background-color: transparent;
		color: #6EBA44;
		border-radius: 0.3rem;
		cursor: pointer;
		font-size: 0.9rem;
		transition: all 0.3s ease;
		user-select: none;
		white-space: nowrap;
	}

	.page-btn:hover:not(.disabled) {
		color: #5a9a3a;
		transform: scale(1.05);
	}

	.page-btn:active:not(.disabled) {
		transform: scale(0.98);
	}

	.page-btn.disabled {
		opacity: 0.4;
		cursor: not-allowed;
		color: #999;
	}

	.index-items {
		display: flex;
		gap: 0.5rem;
		align-items: center;
		flex-wrap: wrap;
		justify-content: center;
	}

	.index-item {
		width: 26px;
		height: 26px;
		background-color: #6EBA44;
		color: white;
		border-radius: 50%;
		display: flex;
		justify-content: center;
		align-items: center;
		font-size: 0.8rem;
		font-weight: bold;
		cursor: pointer;
		transition: all 0.3s ease;
	}

	.index-item:hover {
		transform: scale(1.1);
		box-shadow: 0 2px 8px rgba(110, 186, 68, 0.4);
	}

	.index-item:active {
		transform: scale(1.15) !important;
	}

	.index-item.active {
		transform: scale(1.2);
		box-shadow: 0 3px 10px rgba(110, 186, 68, 0.5);
		animation: pulse 0.5s ease;
	}

	@keyframes pulse {

		0%,
		100% {
			transform: scale(1.2);
		}

		50% {
			transform: scale(1.25);
		}
	}

	.video-item {
		cursor: pointer;
		transition: all 0.3s ease;
		margin-bottom: 0.3rem;
	}

	.video-item:hover {
		transform: translateY(-5px);
	}

	.video-cover {
		position: relative;
		width: 100%;
		height: 10rem;
		border-radius: 12px;
		overflow: hidden;
		margin-bottom: 0.5rem;
	}

	.cover-image {
		width: 100%;
		height: 100%;
		object-fit: cover;
		border-radius: 12px;
	}

	.play-overlay {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: transparent;
		display: flex;
		align-items: center;
		justify-content: center;
		opacity: 1;
		transition: opacity 0.3s ease;
	}

	.video-item:hover .play-overlay {
		opacity: 1;
	}

	.play-icon-overlay {
		width: 30px;
		height: 30px;
		background: transparent;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.play-icon-white {
		width: 30px;
		height: 30px;
		object-fit: contain;
	}

	.video-title-item {
		font-size: 0.7rem;
		color: #9D9D9D;
		text-align: center;
		line-height: 1.4;
		font-weight: 500;
	}

	.video-container {
		background: transparent;
		border-radius: 15px;
		overflow: hidden;
		position: relative;
		box-shadow: none;
		transition: all 0.3s ease;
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

	.video-container.fullscreen .video-content {
		height: calc(100vh - 140px);
		margin-top: 60px;
	}

	.video-container.fullscreen .video-element {
		width: 100%;
		height: 100%;
		object-fit: contain;
	}

	.video-container.fullscreen .video-header {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		width: 90%;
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
		display: flex;
		align-items: center;
		gap: 0.4rem;
	}

	.video-container.fullscreen .video-controls-bottom .control-btn {
		margin-left: 0;
		z-index: 25;
		position: relative;
	}

	.video-container.fullscreen .video-controls-bottom .progress-container {
		flex: 1;
		max-width: 400px;
		margin: 0 1rem;
		z-index: 25;
		position: relative;
	}

	.video-container.fullscreen .video-controls-bottom .time-display {
		position: absolute;
		width: 25rem;
		top: 3rem;
		left: 43%;
		right: 10rem;
		display: flex;
		justify-content: space-between;
		font-size: 0.4rem;
		color: rgba(255, 255, 255, 0.6);
		font-family: monospace;
		z-index: 30;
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

	.screen-btn:hover {
		background: rgba(255, 255, 255, 0.1);
	}

	.screen-icon {
		width: 15px;
		height: 15px;
		object-fit: contain;
	}

	.video-content {
		position: relative;
		width: 100%;
		height: 490px;
		cursor: pointer;
	}

	.video-element {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.video-overlay {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.5);
		display: flex;
		justify-content: center;
		align-items: center;
		z-index: 5;
	}

	.play-button {
		width: 2rem;
		height: 2rem;
		display: flex;
		justify-content: center;
		align-items: center;
		cursor: pointer;
		transition: all 0.3s ease;
	}

	.play-button:hover {
		// background: #fff;
		transform: scale(1.1);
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
		background: transparent;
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
		height: 2px;
		background: rgba(255, 255, 255, 0.3);
		border-radius: 1px;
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
		flex: 1;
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

	// 图标样式
	.icon-play::before {
		content: '▶';
	}

	.icon-pause::before {
		content: '⏸';
	}

	.icon-backward::before {
		content: '⏪';
	}

	.icon-forward::before {
		content: '⏩';
	}

	.icon-maximize::before {
		content: '⛶';
	}

	.icon-minimize::before {
		content: '⛷';
	}

	.home-footer {
		width: 100%;
		margin-top: 2rem;
	}


	// 手机端适配
	// PC端响应式设计
	@media (min-width: 1200px) {
		.science-container {
			min-height: 100vh;
			display: flex;
			flex-direction: column;
		}

		.science-bg {
			height: 15vh;
			min-height: 120px;
		}

		.science-text {
			position: absolute;
			top: 60px;
			text-align: center;
			z-index: 2;
		}

		.science-title {
			font-size: 1.6rem !important;
		}

		.science-subtitle {
			margin-top: 1rem !important;
		}

		.video-title-item {
			font-size: 0.9rem !important;
			color: #9D9D9D;
		}

		.science-image {
			width: 60%;
			max-width: 600px;
			height: auto;
			aspect-ratio: 2.5/1;
		}

		.science-pictures {
			margin: 3rem auto;
			max-width: 1200px;
			width: 95%;
		}

		.science-picture-item {
			height: 8rem;
			min-height: 120px;
			background: transparent;
		}

		.science-picture-item.selected {
			flex: 0 0 25rem;
			height: 10rem;
		}

		.science-picture-item.unselected {
			flex: 0.8;
			height: 9rem;
		}

		.science-picture {
			object-fit: contain;
		}

		.video-category-section {
			width: 14rem;
			height: 5rem;
			display: none;
		}

		.video-category-section[style*="display: block"],
		.video-category-section[style*="display: flex"] {
			width: 14rem !important;
			height: 5rem !important;
		}

		.pc-play-button {
			position: absolute;
			top: 50%;
			right: 70px;
			transform: translateY(-50%);
			width: 60px;
			height: 60px;
			border-radius: 50%;
			display: flex;
			align-items: center;
			justify-content: center;
			cursor: pointer;
			transition: all 0.3s ease;
			z-index: 10;
		}

		.pc-play-button:hover {
			transform: translateY(-50%) scale(1.1);
		}

		.pc-play-icon {
			width: 30px;
			height: 30px;
			object-fit: contain;
		}

		.video-player {
			margin: 2rem auto;
			max-width: 1200px;
			width: 95%;
			background: transparent;
		}

		.video-container {
			margin: 0 1rem;
			background: transparent;
		}

		.video-content {
			height: 800px;
		}

		.video-description {
			margin: 2rem auto;
			max-width: 1200px;
			width: 95%;
		}

		.description-text {
			display: -webkit-box;
			-webkit-line-clamp: 3;
			-webkit-box-orient: vertical;
			overflow: hidden;
			text-overflow: ellipsis;
			margin: 0 auto;
			max-width: 1200px;
			width: 95%;
			font-size: 0.9rem;
			line-height: 2.5 !important;
		}

		.video-grid {
			margin: 3rem auto 0;
			max-width: 1000px;
			width: 90%;
			gap: 2rem;
		}

		.video-item {
			margin-bottom: 0rem;
		}

		.video-cover {
			height: 9rem;
			border-radius: 12px;
			margin-bottom: 0.5rem;
		}

		.cover-image {
			object-fit: cover;
			border-radius: 12px;
		}

		.divider-line {
			margin: 3rem auto 0;
			max-width: 1200px;
			width: 95%;
		}

		.more-videos-btn {
			width: 120px;
			height: 35px;
			font-size: 0.8rem;
		}

		.more-videos-text {
			font-size: 0.9rem !important;
		}

		.video-index-indicator {
			margin: 2rem auto;
			max-width: 1200px;
			width: 95%;
		}

		.index-dot {
			width: 12px;
			height: 12px;
		}

		.index-item {
			width: 24px;
			height: 24px;
			font-size: 12px;
		}

		.qr-code-section {
			margin: 3rem auto 6rem auto !important;
			max-width: 1200px;
			width: 95%;
			display: flex;
			justify-content: center;
		}

		.qr-code-container {
			background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
			border-radius: 18px;
			padding: 1.8rem;
			text-align: center;
			box-shadow: 0 12px 28px rgba(0, 0, 0, 0.1), 0 4px 12px rgba(0, 0, 0, 0.07);
			border: 3px solid #6EBA44;
			position: relative;
			overflow: hidden;
		}

		.qr-code-container::before {
			content: '';
			position: absolute;
			top: -50%;
			left: -50%;
			width: 200%;
			height: 200%;
			background: linear-gradient(45deg, transparent, rgba(110, 186, 68, 0.1), transparent);
			animation: shimmer 3s infinite;
		}

		@keyframes shimmer {
			0% {
				transform: translateX(-100%) translateY(-100%) rotate(45deg);
			}
			100% {
				transform: translateX(100%) translateY(100%) rotate(45deg);
			}
		}

		.qr-code-wrapper {
			background: white;
			border-radius: 14px;
			padding: 1.3rem;
			box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
			position: relative;
			z-index: 1;
			display: inline-block;
		}

		.qr-code-image-container {
			position: relative;
			display: inline-block;
		}

		.qr-code-image {
			width: 130px;
			height: 130px;
			object-fit: contain;
			border-radius: 10px;
			transition: transform 0.3s ease;
			cursor: pointer;
			user-select: none;
		}

		.qr-code-image:hover {
			transform: scale(1.05);
		}

		.qr-code-image:active {
			transform: scale(0.98);
		}

		.qr-code-tip {
			margin-top: 1.5rem !important;
			text-align: center;
		}

		.qr-code-tip-text {
			text-align: center;
			line-height: 1.2;
		}

		.qr-code-tip-line1 {
			font-size: 1.5rem;
			color: #6EBA44;
			font-weight: 500;
			letter-spacing: 0.5px;
			margin-bottom: 0.8rem;
		}

		.qr-code-tip-line2 {
			font-size: 1.3rem;
			color: #6f6f6f;
			font-weight: 400;
			letter-spacing: 0.3px;
		}

		.description-text {
			font-size: 1.0rem;
			line-height: 1.6rem;
		}
	}

	@media (min-width: 1600px) {
		.science-container {
			min-height: 100vh;
		}

		.science-bg {
			height: 18vh;
			min-height: 150px;
		}

		.science-text {
			position: absolute;
			top: 80px;
			text-align: center;
			z-index: 2;
		}

		.science-title {
			font-size: 1.6rem !important;
		}

		.video-title-item {
			font-size: 0.9rem !important;
			color: #9D9D9D;
		}

		.science-image {
			width: 50%;
			max-width: 800px;
			height: auto;
			aspect-ratio: 2.2/1;
		}

		.science-pictures {
			max-width: 1400px;
			width: 90%;
		}

		.science-picture-item {
			height: 9rem;
			min-height: 140px;
			background: transparent;
		}

		.science-picture-item.selected {
			flex: 0 0 30rem;
			height: 12rem;
		}

		.science-picture-item.unselected {
			height: 10rem;
		}

		.science-picture {
			object-fit: contain;
		}

		.video-category-section {
			width: 14rem;
			height: 5rem;
			display: none;
		}

		.video-category-section[style*="display: block"],
		.video-category-section[style*="display: flex"] {
			width: 14rem !important;
			height: 5rem !important;
		}

		.pc-play-button {
			position: absolute;
			top: 50%;
			right: 70px;
			transform: translateY(-50%);
			width: 60px;
			height: 60px;
			border-radius: 50%;
			display: flex;
			align-items: center;
			justify-content: center;
			cursor: pointer;
			transition: all 0.3s ease;
			z-index: 10;
		}

		.pc-play-button:hover {
			transform: translateY(-50%) scale(1.1);
		}

		.pc-play-icon {
			width: 30px;
			height: 30px;
			object-fit: contain;
		}

		.video-player {
			max-width: 1400px;
			width: 90%;
			background: transparent;
		}

		.video-container {
			margin: 0 1rem;
			background: transparent;
		}

		.video-content {
			height: 900px;
		}

		.video-description {
			margin: 2rem auto;
			max-width: 1400px;
			width: 90%;
		}

		.description-text {
			display: -webkit-box;
			-webkit-line-clamp: 3;
			-webkit-box-orient: vertical;
			overflow: hidden;
			text-overflow: ellipsis;
			margin: 0 auto;
			max-width: 1400px;
			width: 90%;
			font-size: 1.1rem;
			line-height: 2.5 !important;
		}

		.video-grid {
			margin: 3rem auto 0;
			max-width: 1100px;
			width: 85%;
			gap: 3rem;
		}

		.video-cover {
			height: 10rem;
			border-radius: 12px;
			margin-bottom: 0.5rem;
		}

		.cover-image {
			object-fit: cover;
			border-radius: 12px;
		}

		.divider-line {
			max-width: 1400px;
			width: 90%;
		}

		.video-index-indicator {
			margin: 2rem auto;
			max-width: 1400px;
			width: 90%;
		}

		.index-dot {
			width: 14px;
			height: 14px;
		}

		.index-item {
			width: 28px;
			height: 28px;
			font-size: 14px;
		}

		// 二维码区域样式 - PC端
		.qr-code-section {
			margin: 3rem auto 6rem auto !important;
			max-width: 1400px;
			width: 90%;
			display: flex;
			justify-content: center;
		}

		.qr-code-container {
			background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
			border-radius: 20px;
			padding: 2rem;
			text-align: center;
			box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1), 0 5px 15px rgba(0, 0, 0, 0.07);
			border: 3px solid #6EBA44;
			position: relative;
			overflow: hidden;
		}

		.qr-code-container::before {
			content: '';
			position: absolute;
			top: -50%;
			left: -50%;
			width: 200%;
			height: 200%;
			background: linear-gradient(45deg, transparent, rgba(110, 186, 68, 0.1), transparent);
			animation: shimmer 3s infinite;
		}

		@keyframes shimmer {
			0% {
				transform: translateX(-100%) translateY(-100%) rotate(45deg);
			}

			100% {
				transform: translateX(100%) translateY(100%) rotate(45deg);
			}
		}

		.qr-code-wrapper {
			background: white;
			border-radius: 15px;
			padding: 1.5rem;
			box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
			position: relative;
			z-index: 1;
			display: inline-block;
		}

		.qr-code-image-container {
			position: relative;
			display: inline-block;
		}

		.qr-code-image {
			width: 140px;
			height: 140px;
			object-fit: contain;
			border-radius: 10px;
			transition: transform 0.3s ease;
			cursor: pointer;
			user-select: none;
		}

		.qr-code-image:hover {
			transform: scale(1.05);
		}

		.qr-code-image:active {
			transform: scale(0.98);
		}

		.qr-code-tip {
			margin-top: 1.8rem !important;
			text-align: center;
		}

		.qr-code-tip-text {
			text-align: center;
			line-height: 1.2;
		}

		.qr-code-tip-line1 {
			font-size: 1.5rem;
			color: #6EBA44;
			font-weight: 500;
			letter-spacing: 0.5px;
			margin-bottom: 0.8rem;
		}

		.qr-code-tip-line2 {
			font-size: 1.3rem;
			color: #6f6f6f;
			font-weight: 400;
			letter-spacing: 0.3px;
		}

	}

	/* Redmi 14C 等设备适配 - 更精确的断点 */
	@media (max-width: 480px) {
		.science-container {
			overflow-x: hidden;
			min-height: auto;
		}

		.home-footer {
			width: 100%;
			margin-top: 0.3rem;
			padding: 0;
		}

		.science-pictures {
			margin: 0.2rem 2rem;
			max-width: calc(100vw - 4rem);
			padding: 0;
		}

		.video-category-section {
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			width: 165px;
			height: 45px;
			z-index: 10;
			transition: transform 0.3s ease;
		}

		.video-category-section.active .category-content {
			transform: translateY(-10px);
		}

		.pc-play-button {
			display: none;
		}

		.category-play-btn {
			display: block;
		}

		.category-content {
			display: flex;
			align-items: center;
			justify-content: space-between;
			height: 100%;
			padding: 0.5rem;
			transition: transform 0.3s ease;
		}

		.category-text {
			align-items: flex-start;
			text-align: left;
		}

		.category-title {
			font-size: 0.7rem !important;
			font-weight: bold;
			text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
		}

		.category-subtitle {
			font-size: 0.4rem !important;
			font-weight: normal;
			text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
		}

		.category-play-icon {
			width: 12px;
			height: 12px;
		}

		.science-picture-item {
			width: 130px;
			height: 35px;
		}

		.science-picture-wrapper {
			position: relative;
			width: 100%;
			height: 100%;
		}

		// 分类名称覆盖层样式 - 825px
		.category-title-overlay {
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			text-align: center;
			z-index: 2;
			pointer-events: none;
		}

		.category-title-chinese {
			color: white;
			font-size: 0.7rem;
			font-weight: bold;
			text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
			margin-bottom: 0.05rem;
			line-height: 1.0;
		}

		.category-title-english {
			color: white;
			font-size: 0.4rem;
			font-weight: normal;
			text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
			line-height: 1.0;
		}

		// 选中状态的图片样式
		.science-picture-item.selected {
			flex: 0 0 150px;
			height: 30px;
		}

		// 未选中状态的图片样式
		.science-picture-item.unselected {
			width: 130px;
			height: 35px;
			opacity: 0.7;
		}

		.science-picture {
			width: 100%;
		}
	}

	@media (max-width: 720px) {
		.science-container {
			overflow-x: hidden;
			min-height: auto;
		}

		.home-footer {
			width: 100%;
			margin-top: 0.5rem;
		}

		.science-bg {
			height: 10vh;
		}

		.science-image {
			width: 80%;
			height: auto;
			margin-top: 150px;
		}

		.science-title {
			font-size: 1.2rem;
		}

		.science-subtitle {
			font-size: 0.7rem;
		}

		.science-pictures {
			gap: 0.5rem;
			margin: 0.2rem 2rem;
			max-width: calc(100vw - 4rem);
			padding: 0;
		}

		.video-category-section {
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			width: 165px;
			height: 45px;
			z-index: 10;
		}

		.pc-play-button {
			display: none;
		}

		.category-play-btn {
			display: block;
		}

		.category-text {
			align-items: flex-start;
			text-align: left;
		}

		.category-title {
			font-size: 0.7rem !important;
			font-weight: bold;
			text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
		}

		.category-subtitle {
			font-size: 0.4rem !important;
			font-weight: normal;
			text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
		}

		.category-play-icon {
			width: 12px;
			height: 12px;
		}

		.science-picture-item {
			width: 130px;
			height: 35px;
		}

		.science-picture-wrapper {
			position: relative;
			width: 100%;
			height: 100%;
		}

		// 分类名称覆盖层样式 - 720px
		.category-title-overlay {
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			text-align: center;
			z-index: 2;
			pointer-events: none;
		}

		.category-title-chinese {
			color: white;
			font-size: 0.7rem;
			font-weight: bold;
			text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
			margin-bottom: 0.05rem;
			line-height: 1.0;
		}

		.category-title-english {
			color: white;
			font-size: 0.4rem;
			font-weight: normal;
			text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
			line-height: 1.0;
		}

		// 选中状态的图片样式
		.science-picture-item.selected {
			flex: 0 0 150px;
			height: 30px;
		}

		// 未选中状态的图片样式
		.science-picture-item.unselected {
			width: 130px;
			height: 35px;
			opacity: 0.7;
		}

		.science-picture {
			width: 100%;
		}


		.video-description {
			margin-top: 0rem !important;
			margin-bottom: 0;
			width: calc(100vw - 2rem);
			margin-left: 1rem;
			margin-right: 1rem;
			text-align: center;
		}

		.description-text {
			font-size: 0.8rem !important;
			line-height: 2;
			padding: 0;
			text-align: center;
			word-break: keep-all;
		}

		.divider-line {
			width: 100vw;
		}

		.more-videos-btn {
			// padding: 0.1rem 1rem;
			height: 12px;
			line-height: 12px;
			text-align: center;
			transform: translate(-62%, -50%);
		}

		.more-videos-btn .more-videos-text {
			font-size: 0.75rem !important;
			color: rgba(255, 255, 255, 0.8);
			text-align: center;
			display: flex;
			align-items: center;
			justify-content: center;
			height: 100%;
		}

		.video-grid {
			grid-template-columns: repeat(3, 1fr);
			gap: 0.5rem;
			margin: 3rem auto 1rem auto !important;
			padding: 0 1rem;
			width: calc(100vw - 2.5rem) !important;
			max-width: 100vw !important;
			box-sizing: border-box;
		}

		// 视频索引指示器 - 768px
		.video-index-indicator {
			margin: 0 0;
			gap: 1rem;
		}

		.index-dot {
			width: 8px;
			height: 8px;
			background-color: #6EBA44;
		}

		.index-items {
			gap: 0.6rem;
		}

		.index-item {
			width: 17px;
			height: 17px;
			background-color: #6EBA44;
			font-size: 10px;
			-webkit-tap-highlight-color: transparent;
			touch-action: manipulation;
		}

		.index-item:active {
			transform: scale(1.15) !important;
		}

		.index-item.active {
			transform: scale(1.2) !important;
		}

		.video-cover {
			height: 80px;
			border-radius: 8px;
			overflow: hidden;
		}

		.cover-image {
			border-radius: 8px;
		}

		.video-item {
			margin-bottom: 0.7rem;
			border-radius: 8px;
			overflow: hidden;
		}

		.video-title-item {
			font-size: 0.65rem !important;
			color: #9D9D9D;
		}

		.play-icon-overlay {
			width: 30px;
			height: 30px;
		}

		.play-icon-white {
			width: 24px;
			height: 24px;
		}

		.video-container {
			background: #fff !important;
			padding-bottom: 0 !important;
		}

		.video-content {
			height: 150px;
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
			background: transparent;
			position: relative;
			width: 100%;
			margin-top: 0.5rem;
		}

		.progress-bar {
			height: 2px;
			border-radius: 1px;
		}

		.progress-bg {
			border-radius: 1.5px;
		}

		.progress-fill {
			border-radius: 1.5px;
		}

		.time-display {
			flex: 1;
			position: absolute;
			top: 2rem;
			left: 10rem;
			right: 4rem;
			justify-content: space-between;
			font-size: 0.5rem;
			color: rgba(255, 255, 255, 0.7);
		}

		.control-icon {
			width: 16px;
			height: 16px;
		}

		.play-icon {
			width: 32px;
			height: 32px;
		}

		.screen-icon {
			width: 15px;
			height: 15px;
		}

		.control-btn {
			font-size: 1rem;
		}

		.play-pause {
			font-size: 1.3rem;
		}

		.time-display {
			font-size: 0.6rem;
		}

		// 二维码区域样式 - 720px
		.qr-code-section {
			margin: 2rem 1rem 3rem 1rem !important;
			display: flex;
			justify-content: center;
		}

		.qr-code-container {
			background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
			border-radius: 16px;
			padding: 1.5rem;
			text-align: center;
			box-shadow: 0 12px 28px rgba(0, 0, 0, 0.1), 0 4px 12px rgba(0, 0, 0, 0.07);
			border: 2px solid #6EBA44;
			position: relative;
			overflow: hidden;
		}

		.qr-code-container::before {
			content: '';
			position: absolute;
			top: -50%;
			left: -50%;
			width: 200%;
			height: 200%;
			background: linear-gradient(45deg, transparent, rgba(110, 186, 68, 0.08), transparent);
			animation: shimmer 3s infinite;
		}

		.qr-code-wrapper {
			background: white;
			border-radius: 12px;
			padding: 1rem;
			box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
			position: relative;
			z-index: 1;
			display: inline-block;
		}

		.qr-code-image-container {
			position: relative;
			display: inline-block;
		}

		.qr-code-image {
			width: 120px;
			height: 120px;
			object-fit: contain;
			border-radius: 8px;
			transition: transform 0.3s ease;
			cursor: pointer;
			user-select: none;
		}

		.qr-code-image:hover {
			transform: scale(1.05);
		}

		.qr-code-image:active {
			transform: scale(0.98);
		}

		.qr-code-tip {
			margin-top: 0.5rem;
			text-align: center;
		}

		.qr-code-tip-text {
			text-align: center;
			line-height: 1.2;
		}

		.qr-code-tip-line1 {
			font-size: 0.9rem;
			color: #6EBA44;
			font-weight: 500;
			letter-spacing: 0.5px;
			margin-bottom: 0.3rem;
		}

		.qr-code-tip-line2 {
			font-size: 0.8rem;
			color: #6f6f6f;
			font-weight: 400;
			letter-spacing: 0.3px;
		}


	}

	@media (max-width: 480px) {
		.science-bg {
			height: 9vh;
		}

		.science-image {
			width: 80%;
			margin-top: 100px;
		}

		.science-title {
			font-size: 1.1rem;
		}

		.science-pictures {
			gap: 0.3rem;
			margin: 0.3rem 1.5rem;
			max-width: calc(100vw - 3rem);
			padding: 0;
		}

		.video-category-section {
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			width: 165px;
			height: 40px;
			z-index: 10;
			transition: transform 0.3s ease;
		}

		.video-category-section.active .category-content {
			transform: translateY(-10px);
		}

		.pc-play-button {
			display: none;
		}

		.category-play-btn {
			display: block;
		}

		.category-content {
			transition: transform 0.3s ease;
		}

		.category-text {
			align-items: flex-start;
			text-align: left;
		}

		.category-title {
			font-size: 0.7rem !important;
			font-weight: bold;
			text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
		}

		.category-subtitle {
			font-size: 0.4rem !important;
			font-weight: normal;
			text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
		}

		.category-play-icon {
			width: 12px;
			height: 12px;
		}

		.science-picture-item {
			width: 140px;
			height: 35px;
		}

		.science-picture-wrapper {
			position: relative;
			width: 100%;
			height: 100%;
		}

		// 分类名称覆盖层样式 - 480px
		.category-title-overlay {
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			text-align: center;
			z-index: 2;
			pointer-events: none;
		}

		.category-title-chinese {
			color: white;
			font-size: 0.6rem;
			font-weight: bold;
			text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
			margin-bottom: 0.05rem;
			line-height: 1.0;
		}

		.category-title-english {
			color: white;
			font-size: 0.4rem;
			font-weight: normal;
			text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
			line-height: 1.0;
		}

		// 选中状态的图片样式
		.science-picture-item.selected {
			flex: 0 0 160px;
			height: 35px;
		}

		// 未选中状态的图片样式
		.science-picture-item.unselected {
			width: 140px;
			height: 35px;
			opacity: 0.7;
		}

		.science-picture {
			width: 100%;
			height: 100%;
			object-fit: cover;
		}


		.video-description {
			margin: 0.5rem 1rem;
			max-width: calc(100vw - 2rem);
			text-align: center;
		}

		.description-text {
			font-size: 0.7rem;
			line-height: 1.8;
			padding: 0;
			text-align: center;
			// word-break: keep-all;
		}

		.divider-line {
			width: 100vw;
		}

		.more-videos-btn {
			padding: 0.5rem 1rem;
			transform: translate(-54%, -50%);
		}

		.more-videos-btn .more-videos-text {
			font-size: 0.9rem !important;
			color: rgba(255, 255, 255, 0.8);
			text-align: center;
			display: flex;
			align-items: center;
			justify-content: center;
			height: 100%;
		}

		.video-grid {
			grid-template-columns: repeat(3, 1fr);
			gap: 0.4rem;
			margin: 2.5rem auto !important;
			padding: 0 1rem;
			width: 100vw !important;
			max-width: 100vw !important;
			box-sizing: border-box;
		}

		// 视频索引指示器 - 480px
		.video-index-indicator {
			margin: 1rem 0;
			gap: 0.8rem;
		}

		.index-dot {
			width: 7px;
			height: 7px;
			background-color: #6EBA44;
		}

		.index-items {
			gap: 0.5rem;
		}

		.index-item {
			width: 25px;
			height: 25px;
			background-color: #6EBA44;
			font-size: 9px;
			-webkit-tap-highlight-color: transparent;
			touch-action: manipulation;
		}

		.index-item:active {
			transform: scale(1.15) !important;
		}

		.index-item.active {
			transform: scale(1.2) !important;
		}

		.video-cover {
			height: 70px;
		}

		.video-item {
			margin-bottom: 0.7rem;
		}

		.video-title-item {
			font-size: 0.8rem !important;
			color: #9D9D9D;
		}

		.play-icon-overlay {
			width: 25px;
			height: 25px;
		}

		.play-icon-white {
			width: 30px;
			height:30px;
		}

		.video-container {
			background: #fff !important;
			padding-bottom: 0 !important;
		}

		.video-content {
			height: 180px;
		}

		.video-header {
			padding: 0.6rem 1rem;
		}

		.video-title {
			font-size: 0.7rem;
		}

		.video-controls-bottom {
			padding: 0.5rem 0.6rem;
			gap: 0.2rem;
			background-color: transparent;
			position: relative;
			width: 100%;
			margin-top: 0.5rem;
		}

		.progress-container {
			flex: 1;
			margin: 0 0.8rem;
			margin-right: 1.5rem;
			z-index: 25;
			position: relative;
		}

		.progress-bar {
			height: 2px;
			border-radius: 1px;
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
			left: 7rem;
			right: 1.5rem;
			justify-content: space-between;
			font-size: 0.4rem;
			color: rgba(255, 255, 255, 0.6);
		}

		.control-icon {
			width: 14px;
			height: 14px;
		}

		.play-icon {
			width: 28px;
			height: 28px;
		}

		.screen-icon {
			width: 16px;
			height: 16px;
		}

		.control-btn {
			font-size: 0.9rem;
		}

		.play-pause {
			font-size: 1.1rem;
		}

		.time-display {
			font-size: 0.7rem;
		}

		.home-footer {
			width: 100%;
			margin-top: 0.5rem;
		}

		// 二维码区域样式 - 480px
		.qr-code-section {
			margin: 1.5rem 0.5rem 3rem 0.5rem !important;
			display: flex;
			justify-content: center;
		}

		.qr-code-container {
			background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
			border-radius: 14px;
			padding: 1.2rem;
			text-align: center;
			box-shadow: 0 10px 24px rgba(0, 0, 0, 0.1), 0 3px 10px rgba(0, 0, 0, 0.07);
			border: 2px solid #6EBA44;
			position: relative;
			overflow: hidden;
		}

		.qr-code-container::before {
			content: '';
			position: absolute;
			top: -50%;
			left: -50%;
			width: 200%;
			height: 200%;
			background: linear-gradient(45deg, transparent, rgba(110, 186, 68, 0.06), transparent);
			animation: shimmer 3s infinite;
		}

		.qr-code-wrapper {
			background: white;
			border-radius: 10px;
			padding: 0.8rem;
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
			position: relative;
			z-index: 1;
			display: inline-block;
		}

		.qr-code-image-container {
			position: relative;
			display: inline-block;
		}

		.qr-code-image {
			width: 100px;
			height: 100px;
			object-fit: contain;
			border-radius: 6px;
			transition: transform 0.3s ease;
			cursor: pointer;
			user-select: none;
		}

		.qr-code-image:hover {
			transform: scale(1.05);
		}

		.qr-code-image:active {
			transform: scale(0.98);
		}

		.qr-code-tip {
			margin-top: 0.4rem;
			text-align: center;
		}

		.qr-code-tip-text {
			text-align: center;
			line-height: 1.2;
		}

		.qr-code-tip-line1 {
			font-size: 0.8rem;
			color: #6EBA44;
			font-weight: 500;
			letter-spacing: 0.3px;
			margin-bottom: 0.25rem;
		}

		.qr-code-tip-line2 {
			font-size: 0.7rem;
			color: #6f6f6f;
			font-weight: 400;
			letter-spacing: 0.2px;
		}


	}
</style>