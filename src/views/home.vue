<template>
	<main class="home-container">
		<div class="carousel-view">
			<el-carousel height="100vh" indicator-position="inside" arrow="never" @change="handleCarouselChange">
				<el-carousel-item style="width: 100vw; height:100vh;">
					<el-image style="width: 100vw; height:100vh; "
						:src="homeBanner1" fit="cover" />
				</el-carousel-item>
				<el-carousel-item style="width: 100vw; height:100vh">
					<el-image style="width: 100vw; height: 100vh;"
						:src="homeBanner2" fit="cover" />
				</el-carousel-item>
			</el-carousel>
		</div>
		<div class="home-part">
		</div>
		<div class="applicable-population">
			<div class="top-people">
				<div style="display: flex;flex-direction: column;">
					<span style="font-size: 1.1rem;font-weight: bold;">适用人群</span>
					<span class="description-text" style="font-size: 0.8rem;color:gray;margin-top: 5px;">口感消新、居冢必苗，老人孩子都发喝</span>
				</div>
			</div>
			<div class="people-category">
				<div v-for="(category, index) in data.peopleCategories" :key="index" class="category-item"
					:class="{ 'category-item-clicked': data.clickedIndex === index }"
					:style="{ backgroundImage: `url(${category.image})` }"
					@click="handleCategoryClick(index)">
					<!-- 分类标题覆盖层 -->
					<div class="category-title-overlay">
						<div class="category-title-chinese">{{ category.title }}</div>
						<div class="category-title-english">{{ category.titleEn }}</div>
					</div>
				</div>
			</div>
			<div class="beach-view">
		    </div>
			<div class="healthy-view">
				<div class="healthy-top-people">
					<div style="display: flex;flex-direction: column;">
						<span style="font-size:0.9rem;font-weight: bold;">随时随D健康加D</span>
						<span style="font-size:0.7rem;color:gray;margin-top: 5px;">每天喝一杯，补充维生素D，变得超享受</span>
					</div>
					<div class="arrow-buttons">
						<img :src="homeLeftArrow" alt="左箭头" class="arrow-left" />
						<img :src="homeGreenRightArrow" alt="右箭头" class="arrow-right" @click="nextHealthy" />
					</div>
				</div>
				<div class="healthy-category">
					<div v-for="(category, index) in data.healthyCategories" :key="index" class="healthy-item" 
						:class="{ active: data.selectedHealthyIndex === index }" @click="selectHealthy(index)">
						<div class="healthy-content">
							<img :src="category.image" alt="健康分类" class="healthy-image" />
							<div class="healthy-text">
								<div class="healthy-title">{{ category.title }}</div>
								<div class="healthy-subtitle">{{ category.subTitle }}</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="home-footer">
			<Footer :isFixed="false"></Footer>
		</div>
	</main>
</template>
<script setup>
	import {
		ref,
		computed,
		reactive
	} from 'vue'
	import Footer from '@/components/footer/index.vue'
	import { getImageUrl } from '@/constants'
	
	// 图片资源 URL
	const homeBanner1 = getImageUrl('homeBanner1.jpg')
	const homeBanner2 = getImageUrl('homeBanner2.jpg')
	const home1 = getImageUrl('home1.png')
	const homeRightArrow = getImageUrl('home-right-arrow.png')
	const homePeople1 = getImageUrl('home-people1.png')
	const homePeople2 = getImageUrl('home-people2.png')
	const homePeople3 = getImageUrl('home-people3.png')
	const homePeople4 = getImageUrl('home-people4.png')
	const homeFamily = getImageUrl('home-family.png')
	const homeStudy = getImageUrl('home-study.png')
	const homeHealthy = getImageUrl('home-healthy.png')
	const homeMeeting = getImageUrl('home-meetting.png')
	const homeLeftArrow = getImageUrl('home-left-arrow.png')
	const homeGreenRightArrow = getImageUrl('home-green-right-arrow.png')
	// 统一数据管理
	const data = reactive({
		// 菜单数据
		menu: [{
				index: '1',
				title: '首页'
			},
			{
				index: '2',
				title: '产品介绍'
			},
			{
				index: '3',
				title: '工厂介绍'
			},
			{
				index: '4',
				title: '关于华大康成',
				sub: [{
						index: '4-1',
						title: '企业动态1',
					},
					{
						index: '4-2',
						title: '企业动态2',
					}
				]
			}
		],
		// 状态数据
		activeIndex: '1',
		selectedCategory: 1,
		selectedHealthyIndex: 0, // 当前选中的健康分类索引
		clickedIndex: -1, // 当前点击的图片索引
		// 人群分类数据
		peopleCategories: [{
				image: homePeople1,
				title: '儿童',
				titleEn: 'Children'
			},
			{
				image: homePeople2,
				title: '成年人',
				titleEn: 'Adult'
			},
			{
				image: homePeople3,
				title: '老年人',
				titleEn: 'Old People'
			},
			{
				image: homePeople4,
				title: '孕妇',
				titleEn: 'Pregnant'
			}
		],
		// 健康分类数据
		healthyCategories: [{
				image: homeFamily,
				title: '居家生活',
				subTitle: 'Home Life'
			},
			{
				image: homeStudy,
				title: '学习工作',
				subTitle: 'Study and Work'
			},
			{
				image: homeHealthy,
				title: '运动健身',
				subTitle: 'Study and Work'
			},
			{
				image: homeMeeting,
				title: '商务会议',
				subTitle: 'Business Conference'
			}
		]
	})

	// 处理图片点击事件
	const handleCategoryClick = (index) => {
		data.clickedIndex = index
		// 3秒后恢复原状
		setTimeout(() => {
			data.clickedIndex = -1
		}, 3000)
	}

	// 健康分类切换方法
	const prevHealthy = () => {
		if (data.selectedHealthyIndex > 0) {
			data.selectedHealthyIndex--
		} else {
			data.selectedHealthyIndex = data.healthyCategories.length - 1 // 循环到最后一个
		}
	}
	
	const nextHealthy = () => {
		if (data.selectedHealthyIndex < data.healthyCategories.length - 1) {
			data.selectedHealthyIndex++
		}
		// 到达最后一个时停止，不循环
	}
	
	// 直接选择健康分类
	const selectHealthy = (index) => {
		data.selectedHealthyIndex = index
	}
	
	// 轮播图切换处理
	const handleCarouselChange = (index) => {
		// 轮播图切换，无需动画效果
	}


	const handleSelect = (key, keyPath) => {
		console.log(key, keyPath)
		data.activeIndex = key
	}

	const selectCategory = (index) => {
		data.selectedCategory = index
	}
</script>

<style lang="scss" scoped>
	.home-container {
		width: 100vw;
		min-height: 182vh;
		position: relative;
		background: transparent;
		-webkit-overflow-scrolling: touch;
		-webkit-transform: translateZ(0);
		transform: translateZ(0);
		-webkit-backface-visibility: hidden;
		backface-visibility: hidden;
		overflow-x: hidden;
		padding-bottom: 0;
	}

	@media (max-width: 1024px) {
		.home-container {
			min-height: 90vh;
		}
		
		.healthy-title {
			font-size: 0.8rem;
		}

		.healthy-subtitle {
			font-size: 0.6rem;
		}
		
		/* 调整内联样式文字大小 */
		.top-people span:last-child,
		.healthy-top-people span:last-child {
			font-size: 0.7rem !important;
		}
	}

	@media (max-width: 480px) {
		.home-container {
			min-height: 190vh;
		}
	}

	/* PC端字体大小调整 - 放在移动端媒体查询之后 */
	@media (min-width: 1200px) {
		.applicable-population .top-people .description-text {
			font-size: 0.9rem !important;
		}
	}

	@media (min-width: 1600px) {
		.applicable-population .top-people .description-text {
			font-size: 1rem !important;
		}
	}

	.carousel-view {
		width: 100vw;
		height: 100vh;
		margin-top: 0; /* 让轮播图从顶部开始，全屏显示 */
		position: relative;
		z-index: 10;
		-webkit-transform: translateZ(0);
		transform: translateZ(0);
		-webkit-backface-visibility: hidden;
		backface-visibility: hidden;
		transition: transform 0.6s ease;
		overflow: hidden;
		cursor: pointer;
		
		&:hover {
			transform: scale(1.02) translateZ(0);
		}
	}
	
	
	
	.home-part {
		width: 100vw;
		height: 110vh;
		background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/home1.png');
		background-repeat: no-repeat;
		background-size: cover;
		background-position: center;
		background-attachment: scroll;
		margin-left: calc(-50vw + 50%);
		margin-right: calc(-50vw + 50%);
		position: relative;
		overflow: hidden;
		margin-top: 0px;
		-webkit-transform: translateZ(0);
		transform: translateZ(0);
		-webkit-backface-visibility: hidden;
		backface-visibility: hidden;
		border-radius: 25px;
		-webkit-border-radius: 25px;
		transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
		cursor: pointer;
		
		&:hover {
			transform: scale(1.03) translateZ(0);
		}
		
		&:active {
			transform: scale(1.06) translateZ(0);
		}
	}




	.applicable-population {
		display: flex;
		flex-direction: column;
		padding: 10px 0px;
		background-color: transparent;
		width: 100vw;
		margin: 1rem 1rem 2rem 0;
		-webkit-transform: translateZ(0);
		transform: translateZ(0);
		-webkit-backface-visibility: hidden;
		backface-visibility: hidden;
		-webkit-overflow-scrolling: touch;
		position: relative;
		z-index: 1;
	}

	.top-people {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		text-align: left;
		margin: 0px 20px;

	}

	@media (min-width: 1200px) {
		.top-people {
			margin: 0px 3rem;
			
			span:first-child {
				font-size: 1.2rem !important;
			}
			
			span:last-child {
				font-size: 0.7rem !important;
			}
		}
	}

	@media (min-width: 1600px) {
		.top-people {
			margin: 0px 3rem;
			
			span:first-child {
				font-size: 1.4rem !important;
			}
			
			span:last-child {
				font-size: 0.8rem !important;
			}
		}
	}

	.people-category {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		align-items: center;
		margin: 10px 10px 0px 10px;
		gap: 10px;
		-webkit-transform: translateZ(0);
		transform: translateZ(0);
		-webkit-backface-visibility: hidden;
		backface-visibility: hidden;
	}

	@media (min-width: 1200px) {
		.people-category {
			margin: 20px auto 0px auto;
			gap: 1.5rem;
			max-width: 1000px;
			justify-content: center;
		}
	}

	@media (min-width: 1600px) {
		.people-category {
			margin: 20px auto 0px auto;
			gap: 2rem;
			max-width: 1200px;
			justify-content: center;
		}
	}

	.category-item {
		display: flex;
		flex-direction: column;
		cursor: pointer;
		transition: all 0.6s ease;
		flex: 1;
		height: 18rem;
		min-width: 0;
		min-height: 200px;
		-webkit-transform: translateZ(0);
		transform: translateZ(0);
		-webkit-backface-visibility: hidden;
		backface-visibility: hidden;
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
		border-radius: 8px;
		overflow: hidden;
		position: relative;
		
		&:hover {
			transform: scale(1.08) translateZ(0);
		}
		
		&:active {
			transform: scale(1.12) translateZ(0);
		}

		&:nth-child(1) {
			background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/home-people1.png');
		}

		&:nth-child(2) {
			background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/home-people2.png');
		}

		&:nth-child(3) {
			background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/home-people3.png');
		}

		&:nth-child(4) {
			background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/home-people4.png');
		}

		&.active {
			flex: 2;
			height: 300px;
			-webkit-transform: translateZ(0) scale(1);
			transform: translateZ(0) scale(1);
		}
	}

	@media (min-width: 1200px) {
		.category-item {
			height: 25rem;
			min-height: 300px;
			flex: 0 0 300px;
			max-width: 300px;
			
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
			color: rgba(255, 255, 255, 0.9);
		}

		.category-title-english {
			font-size: 0.9rem;
			color: rgba(255, 255, 255, 0.8);
		}
	}

	@media (min-width: 1600px) {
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
			color: rgba(255, 255, 255, 0.9);
		}

		.category-title-english {
			font-size: 1rem;
			color: rgba(255, 255, 255, 0.8);
		}
	}

	.category-item-clicked {
		transform: scale(1.1) translateZ(0) !important;
		z-index: 10;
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

	.beach-view {
		width: 100vw;
		height: 57rem;
		background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/home2.png');
		background-repeat: no-repeat;
		background-size: contain;
		background-size: 100%;
		background-attachment: scroll;
		margin-top: 2rem;
		// margin-left: calc(-50vw + 50%);
		// margin-right: calc(-50vw + 50%);
		position: relative;
		-webkit-transform: translateZ(0);
		transform: translateZ(0);
		-webkit-backface-visibility: hidden;
		backface-visibility: hidden;
		transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
		cursor: pointer;
	}

	@media (min-width: 1200px) {
		.beach-view {
			height: 65rem;
			margin-top: 4rem;
		}
	}

	@media (min-width: 1600px) {
		.beach-view {
			height: 75rem;
			margin-top: 5rem;
		}
	}

	.beach-view:hover {
		transform: scale(1.03) translateZ(0);
	}

	.beach-view:active {
		transform: scale(1.06) translateZ(0);
	}

	.healthy-view {
		position: absolute;
		top: calc(52% + 3rem);
		left: 48%;
		transform: translateX(-50%);
		width: 85%;
		height: 31rem;
		background-color: white;
		border-radius: 25px;
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
		z-index: 10;
		padding: 2rem 1rem;
		box-sizing: border-box;
	}

	@media (min-width: 1200px) {
		.healthy-view {
			top: calc(59% + 1rem);
			left: 50%;
			transform: translateX(-50%);
			width: 80%;
		}
	}

	@media (min-width: 1600px) {
		.healthy-view {
			top: calc(59% + 1rem);
			left: 50%;
			transform: translateX(-50%);
			width: 75%;
		}
	}

	.healthy-top-people {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		text-align: left;
		margin: 0px 0px;
	}

	@media (min-width: 1200px) {
		.healthy-top-people {
			padding: 0 2rem;
			
			span:first-child {
				font-size: 1.2rem !important;
			}
			
			span:last-child {
				font-size: 0.9rem !important;
				margin-top: 8px !important;
			}
		}
		
		.arrow-left,
		.arrow-right {
			width: 20px !important;
			height: 20px !important;
		}
	}

	@media (min-width: 1600px) {
		.healthy-top-people {
			padding: 0 2.5rem;
			
			span:first-child {
				font-size: 1.4rem !important;
			}
			
			span:last-child {
				font-size: 0.8rem !important;
				margin-top: 8px !important;
			}
		}
		
		.arrow-left,
		.arrow-right {
			width: 24px !important;
			height: 24px !important;
		}
	}

	.healthy-category {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-top: 20px;
		gap: 0rem;
		padding: 0 0.5rem;
		/* Safari兼容性修复 */
		-webkit-box-orient: horizontal;
		-webkit-box-direction: normal;
		-webkit-box-align: center;
		-webkit-box-pack: justify;
		/* 确保Safari正确渲染 */
		-webkit-flex-direction: row;
		-webkit-justify-content: space-between;
		-webkit-align-items: center;
	}

	.healthy-item {
		flex: 1;
		display: block;
		padding: 0;
		cursor: pointer;
		transition: transform 0.3s ease;
		margin: 0 0.02rem;
		text-align: center;
	}

	.healthy-content {
		display: block;
		width: 100%;
		text-align: center;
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

	@media (min-width: 1200px) {
		.healthy-title {
			font-size: 1.1rem !important;
		}
		
		.healthy-subtitle {
			font-size: 0.8rem !important;
		}
	}

	@media (min-width: 1600px) {
		.healthy-title {
			font-size: 1.3rem !important;
		}
		
		.healthy-subtitle {
			font-size: 0.9rem !important;
		}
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
	}

	.arrow-left:hover,
	.arrow-right:hover {
		transform: scale(1.2);
	}

	.healthy-item:hover {
		transform: scale(1.1);
	}

	.healthy-item:active {
		transform: scale(0.95);
	}

	.healthy-item.active {
		transform: scale(1.05) !important;
	}

	.healthy-image {
		width: 85%;
		height: 18rem;
		object-fit: cover;
		display: block;
		max-width: 100%;
		margin: 0.5rem auto;
		border-radius: 1rem;
		// background-color: orange;
		/* Safari兼容性修复 */
		-webkit-object-fit: contain;
		-webkit-transform: translateZ(0);
	}

	.category-name {
		font-size: 14px;
		color: #333;
		font-weight: 500;
		text-align: center;
	}


	.home-footer {
		width: 100%;
		margin-top: 0;
	}

	// 手机端适配
	@media (max-width: 720px) {
		.home-container {
			overflow-x: hidden;
			width: 100%;
		}

		.carousel-view {
			height: 45vh !important;
			width: 100vw;
			margin-left: calc(-50vw + 50%);
			margin-right: calc(-50vw + 50%);
			position: relative;
			overflow: hidden;
			transition: transform 0.6s ease;
			cursor: pointer;
			
			&:hover {
				transform: scale(1.05) translateZ(0);
			}
			
			&:active {
				transform: scale(1.08) translateZ(0);
			}
		}

		:deep(.el-carousel) {
			width: 100vw !important;
			height: 45vh !important;
			position: relative !important;
		}

		:deep(.el-carousel__container) {
			width: 100vw !important;
			height: 45vh !important;
			position: relative !important;
		}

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
			overflow: hidden;
			background-size: cover;
			background-position: center;
			transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
			cursor: pointer;
			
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

		.home-footer {
			width: 100vw;
			margin-top: 2rem;
		}

		.people-category {
			display: flex;
			flex-direction: row;
			justify-content: space-between;
			align-items: center;
			margin: 1rem 23px 0 23px;
			gap: 5px;
			-webkit-transform: translateZ(0);
			transform: translateZ(0);
			-webkit-backface-visibility: hidden;
			backface-visibility: hidden;
		}

		.category-item {
			display: flex;
			flex-direction: column;
			cursor: pointer;
			transition: all 0.6s ease;
			flex: 0 0 25%;
			height: 8rem;
			min-width: 0;
			min-height: 128px;
			max-width: 25%;
			-webkit-transform: translateZ(0);
			transform: translateZ(0);
			-webkit-backface-visibility: hidden;
			backface-visibility: hidden;
			background-size: cover;
			background-position: center;
			background-repeat: no-repeat;
			border-radius: 8px;
			overflow: hidden;
			position: relative;
			
			&:hover {
				transform: scale(1.05) translateZ(0);
			}
			
			&:active {
				transform: scale(1.08) translateZ(0);
			}

			&:nth-child(1) {
				background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/home-people1.png');
			}

			&:nth-child(2) {
				background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/home-people2.png');
			}

			&:nth-child(3) {
				background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/home-people2.png');
			}

			&:nth-child(4) {
				background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/home-people2.png');
			}

			&.active {
				flex: 2;
				height: 300px;
				-webkit-transform: translateZ(0) scale(1);
				transform: translateZ(0) scale(1);
			}
		}

		.category-title-overlay {
			bottom: 1rem;
		}

		.category-title-chinese {
			font-size: 0.9rem;
			margin-bottom: 0.1rem;
			color: rgba(255, 255, 255, 0.9);
		}

		.category-title-english {
			font-size: 0.7rem;
			color: rgba(255, 255, 255, 0.8);
		}

		.beach-view {
			height: 15rem;
			margin: 1rem 0 1rem 0;
			width: 100vw;
			transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
			cursor: pointer;
		}

		.beach-view:hover {
			transform: scale(1.03) translateZ(0);
		}

		.beach-view:active {
			transform: scale(1.06) translateZ(0);
		}

		.healthy-view {
			width: 94%;
			height: 23rem;
			margin: -6rem auto 2rem auto;
			padding: 2.5rem 1.5rem;
			box-sizing: border-box;
			position: relative;
		}
		.healthy-top-people{
			display: flex;
			flex-direction: row;
			justify-content: space-between;
			text-align: left;
			margin: 0px 0px;
		}

		.healthy-top-people span:last-child {
			margin-top: 8px !important;
		}

		.healthy-category {
			flex-direction: row;
			gap: 0.5rem;
			width: 100%;
			padding: 0 0;
			justify-content: space-between;
			/* Safari兼容性修复 */
			-webkit-box-orient: horizontal;
			-webkit-box-direction: normal;
			-webkit-flex-direction: row;
			-webkit-justify-content: space-between;
		}

		.healthy-item {
			flex: 1;
			padding: 0;
			margin: 0 0rem;
		}

		.healthy-image {
			width: 100%;
			height: 180px;
			object-fit: cover;
		}

		.healthy-title {
			font-size: 0.8rem;
		}

		.healthy-subtitle {
			font-size: 0.6rem;
		}

		// 轮播图指示器手机端适配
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
		}

		:deep(.el-carousel__indicator .el-carousel__button) {
			width: 10px !important;
			height: 10px !important;
			border-radius: 50% !important;
			background-color: rgba(255, 255, 255, 0.7) !important;
			border: 1px solid rgba(255, 255, 255, 0.9) !important;
			transition: all 0.3s ease !important;
			opacity: 1 !important;
		}

		:deep(.el-carousel__indicator.is-active .el-carousel__button) {
			background-color: #6FBA45 !important;
			border-color: #6FBA45 !important;
			transform: scale(1.3) !important;
		}

		:deep(.el-carousel__indicator .el-carousel__button) {
			width: 8px !important;
			height: 8px !important;
			border-radius: 50% !important;
			background-color: #ccc !important;
			border: none !important;
			transition: all 0.3s ease !important;
		}

		:deep(.el-carousel__indicator.is-active .el-carousel__button) {
			background-color: #6FBA45 !important;
			transform: scale(1.2) !important;
		}

		:deep(.el-carousel__indicator:hover .el-carousel__button) {
			background-color: #999 !important;
		}
	}

	@media (max-width: 480px) {
		.carousel-view {
			height: 45vh !important;
			width: 100vw;
			margin-left: calc(-50vw + 50%);
			margin-right: calc(-50vw + 50%);
			position: relative;
			overflow: hidden;
			transition: transform 0.6s ease;
			cursor: pointer;
			
			&:hover {
				transform: scale(1.05) translateZ(0);
			}
			
			&:active {
				transform: scale(1.08) translateZ(0);
			}
		}

		:deep(.el-carousel) {
			width: 100vw !important;
			height: 45vh !important;
			position: relative !important;
		}

		:deep(.el-carousel__container) {
			width: 100vw !important;
			height: 45vh !important;
			position: relative !important;
		}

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
			overflow: hidden;
			background-size: cover;
			background-position: center;
			transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
			cursor: pointer;
			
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

		.home-footer {
			width: 100vw;
			margin-top: 2rem;
			position: relative;
			z-index: 1;
		}

		.people-category {
			display: flex;
			flex-direction: row;
			justify-content: space-between;
			align-items: center;
			margin: 1rem 23px 0 23px;
			gap: 5px;
			-webkit-transform: translateZ(0);
			transform: translateZ(0);
			-webkit-backface-visibility: hidden;
			backface-visibility: hidden;
		}

		.category-item {
			display: flex;
			flex-direction: column;
			cursor: pointer;
			transition: all 0.6s ease;
			flex: 0 0 25%;
			height: 8rem;
			min-width: 0;
			min-height: 128px;
			max-width: 25%;
			-webkit-transform: translateZ(0);
			transform: translateZ(0);
			-webkit-backface-visibility: hidden;
			backface-visibility: hidden;
			background-size: cover;
			background-position: center;
			background-repeat: no-repeat;
			border-radius: 8px;
			overflow: hidden;
			position: relative;
			
			&:hover {
				transform: scale(1.05) translateZ(0);
			}
			
			&:active {
				transform: scale(1.08) translateZ(0);
			}

			&:nth-child(1) {
				background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/home-people1.png');
			}

			&:nth-child(2) {
				background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/home-people2.png');
			}

			&:nth-child(3) {
				background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/home-people3.png');
			}

			&:nth-child(4) {
				background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/home-people4.png');
			}

			&.active {
				flex: 2;
				height: 300px;
				-webkit-transform: translateZ(0) scale(1);
				transform: translateZ(0) scale(1);
			}
		}

		.category-title-overlay {
			bottom: 0.8rem;
		}

		.category-title-chinese {
			font-size: 0.9rem;
			margin-bottom: 0.05rem;
			color: rgba(255, 255, 255, 0.9);
		}

		.category-title-english {
			font-size: 0.7rem;
			color: rgba(255, 255, 255, 0.8);
		}

		.beach-view {
			height: 15rem;
			margin: 1rem 0 1rem 0;
			width: 100vw;
			transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
			cursor: pointer;
		}

		.beach-view:hover {
			transform: scale(1.03) translateZ(0);
		}

		.beach-view:active {
			transform: scale(1.06) translateZ(0);
		}

		.healthy-view {
			width: 95%;
			height: 20rem;
			margin: -8rem auto 2rem auto;
			padding: 1.5rem 1.2rem;
			box-sizing: border-box;
			position: relative;
			z-index: 5;
		}
		.healthy-top-people{
			display: flex;
			flex-direction: row;
			justify-content: space-between;
			text-align: left;
			margin: 0px 0px;
		}

		.healthy-top-people span:last-child {
			margin-top: 8px !important;
		}

		.healthy-category {
			flex-direction: row;
			gap: 0.5rem;
			width: 100%;
			padding: 0 0;
			justify-content: space-between;
			/* Safari兼容性修复 */
			-webkit-box-orient: horizontal;
			-webkit-box-direction: normal;
			-webkit-flex-direction: row;
			-webkit-justify-content: space-between;
		}

		.healthy-item {
			flex: 1;
			padding: 0;
			margin: 0 0rem;
		}

		.healthy-image {
			width: 100%;
			height: 120px;
			object-fit: cover;
		}

		.healthy-title {
			font-size: 0.8rem;
		}

		.healthy-subtitle {
			font-size: 0.6rem;
		}

		// 轮播图指示器手机端适配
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
		}

		:deep(.el-carousel__indicator .el-carousel__button) {
			width: 10px !important;
			height: 10px !important;
			border-radius: 50% !important;
			background-color: rgba(255, 255, 255, 0.7) !important;
			border: 1px solid rgba(255, 255, 255, 0.9) !important;
			transition: all 0.3s ease !important;
			opacity: 1 !important;
		}

		:deep(.el-carousel__indicator.is-active .el-carousel__button) {
			background-color: #6FBA45 !important;
			border-color: #6FBA45 !important;
			transform: scale(1.3) !important;
		}

		:deep(.el-carousel__indicator .el-carousel__button) {
			width: 8px !important;
			height: 8px !important;
			border-radius: 50% !important;
			background-color: #ccc !important;
			border: none !important;
			transition: all 0.3s ease !important;
		}

		:deep(.el-carousel__indicator.is-active .el-carousel__button) {
			background-color: #6FBA45 !important;
			transform: scale(1.2) !important;
		}

		:deep(.el-carousel__indicator:hover .el-carousel__button) {
			background-color: #999 !important;
		}
	}

	// PC端轮播图样式
	@media (min-width: 1200px) {
		:deep(.el-carousel) {
			width: 100vw !important;
			height: 100vh !important;
		}

		:deep(.el-carousel__container) {
			width: 100vw !important;
			height: 100vh !important;
		}

		:deep(.el-carousel-item) {
			width: 100vw !important;
			height: 100vh !important;
		}

		:deep(.el-image) {
			width: 100vw !important;
			height: 100vh !important;
		}
	}

	// 轮播图指示器样式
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

	// PC端Safari适配
	@media (min-width: 1200px) {
		.healthy-item {
			margin: 0;
		}
	}
</style>