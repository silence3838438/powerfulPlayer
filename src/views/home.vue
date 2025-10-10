<template>
	<main class="home-container">
		<div class="carousel-view" :class="{ 'carousel-switch-animation': data.isCarouselSwitching }">
			<el-carousel height="auto" indicator-position="inside" arrow="never" @change="handleCarouselChange">
				<el-carousel-item style="width: 100vw; height:80vh;">
					<el-image style="width: 100vw; height:80vh; "
						:src="homeBanner1" fit="cover" />
				</el-carousel-item>
				<el-carousel-item style="width: 100vw; height:80vh">
					<el-image style="width: 100vw; height: 80vh;"
						:src="homeBanner2" fit="cover" />
				</el-carousel-item>
			</el-carousel>
		</div>
		<div class="home-part">
			<div class="detail-button">
				<span class="detail-text">查看详情</span>
				<img style="width:9px;height:9px;" :src="homeRightArrow" />
			</div>
		</div>
		<div class="applicable-population">
			<div class="top-people">
				<div style="display: flex;flex-direction: column;">
					<span style="font-size: 0.9rem;font-weight: bold;">适用人群</span>
					<span style="font-size: 0.5rem;color:gray;margin-top: 5px;">口感消新、居冢必苗，老人孩子都发喝</span>
				</div>
				<div class="people-button">
					<span class="people-detail-text">查看详情</span>
					<img style="width:9px;height:9px;" :src="homeRightArrow" />
				</div>
			</div>
			<div class="people-category">
				<div v-for="(category, index) in data.peopleCategories" :key="index" class="category-item"
					:class="{ 'category-item-clicked': data.clickedIndex === index }"
					:style="{ backgroundImage: `url(${category.image})` }"
					@click="handleCategoryClick(index)">
				</div>
			</div>
			<div class="beach-view">
		    </div>
			<div class="healthy-view">
				<div class="healthy-top-people">
					<div style="display: flex;flex-direction: column;">
						<span style="font-size:0.9rem;font-weight: bold;">随时随D健康加D</span>
						<span style="font-size:0.5rem;color:gray;margin-top: 5px;">每天喝一杯，补充维生素D，变得超享受</span>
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
			<Footer></Footer>
		</div>
	</main>
</template>
<script setup>
	import {
		ref,
		computed,
		reactive
	} from 'vue'
	import homeBanner1 from '@/static/homeBanner1.jpg'
	import homeBanner2 from '@/static/homeBanner2.jpg'
	import home1 from '@/static/home1.png'
	import homeRightArrow from '@/static/home-right-arrow.png'
	import homePeople1 from '@/static/home-people1.png'
	import homePeople2 from '@/static/home-people2.png'
	import homePeople3 from '@/static/home-people3.png'
	import homePeople4 from '@/static/home-people4.png'
	import homeFamily from '@/static/home-family.png'
	import homeStudy from '@/static/home-study.png'
	import homeHealthy from '@/static/home-healthy.png'
	import homeMeeting from '@/static/home-meetting.png'
	import homeLeftArrow from '@/static/home-left-arrow.png'
	import homeGreenRightArrow from '@/static/home-green-right-arrow.png'
	import Footer from '@/components/footer/index.vue'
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
		isCarouselSwitching: false, // 控制轮播图切换动画
		clickedIndex: -1, // 当前点击的图片索引
		// 人群分类数据
		peopleCategories: [{
				image: homePeople1
			},
			{
				image: homePeople2
			},
			{
				image: homePeople3
			},
			{
				image: homePeople4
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
		data.isCarouselSwitching = true
		// 1.5秒后重置动画状态
		setTimeout(() => {
			data.isCarouselSwitching = false
		}, 1500)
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
		padding-bottom: 15vh; /* 为固定footer留出更多空间 */
	}

	@media (max-width: 480px) {
		.home-container {
			min-height: 140vh;
		}
	}

	.carousel-view {
		width: 100vw;
		margin-top: 60px;
		position: relative;
		z-index: 10;
		-webkit-transform: translateZ(0);
		transform: translateZ(0);
		-webkit-backface-visibility: hidden;
		backface-visibility: hidden;
		margin-left: calc(-50vw + 50%);
		margin-right: calc(-50vw + 50%);
		transition: transform 0.6s ease;
		overflow: hidden;
		cursor: pointer;
		
		&:hover {
			transform: scale(1.02) translateZ(0);
		}
		
		&:active {
			transform: scale(1.05) translateZ(0);
		}
		
		&.carousel-switch-animation {
			animation: carouselSwitchScale 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
		}
	}
	
	@keyframes carouselSwitchScale {
		0% {
			transform: scale(1) translateZ(0);
		}
		20% {
			transform: scale(1.02) translateZ(0);
		}
		40% {
			transform: scale(1.06) translateZ(0);
		}
		60% {
			transform: scale(1.08) translateZ(0);
		}
		80% {
			transform: scale(1.04) translateZ(0);
		}
		100% {
			transform: scale(1) translateZ(0);
		}
	}
	
	.home-part {
		width: 100vw;
		height: 110vh;
		background-image: url('@/static/home1.png');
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

	.detail-button {
		background-color: #72B84A;
		border-radius: 25px;
		padding: 2px 5px;
		display: flex;
		align-items: center;
		gap: 3px;
		cursor: pointer;
		transition: all 0.6s ease;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
		position: absolute;
		top: 30%;
		left: 50%;
		transform: translate(-50%, -50%);

		&:hover {
			background-color: #72B84A;
			transform: translate(-50%, -50%) translateY(-2px);
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
		}
	}

	.detail-text {
		color: rgba(255, 255, 255, 0.7);
		font-size: 10px;
		font-weight: 500;
		white-space: nowrap;
	}

	.arrow-icon {
		width: 12px;
		height: 12px;
		transition: transform 0.3s ease;
		filter: brightness(0) invert(1);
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

		.people-button {
			background-color: #72B84A;
			border-radius: 12px;
			padding: 1px 6px;
			height: 15px;
			margin: auto 20px;
			display: flex;
			align-items: center;
			gap: 3px;
			cursor: pointer;
			transition: all 0.6s ease;
			box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

			&:hover {
				background-color: #72B84A;
				transform: translateY(-2px);
				box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
			}

			.people-detail-text {
				font-size: 10px;
				font-weight: 500;
				white-space: nowrap;
				color: rgba(255, 255, 255, 0.7);
			}

			img {
				width: 6px;
				height: 6px;
				filter: brightness(0) invert(1);
				transition: transform 0.3s ease;
			}

			&:hover img {
				transform: translateX(3px);
			}
		}
	}

	@media (min-width: 1200px) {
		.top-people {
			margin: 0px 3rem;
		}
	}

	@media (min-width: 1600px) {
		.top-people {
			margin: 0px 3rem;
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
			margin: 20px 3rem 0px 3rem;
		}
	}

	@media (min-width: 1600px) {
		.people-category {
			margin: 20px 3rem 0px 3rem;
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
		
		&:hover {
			transform: scale(1.05) translateZ(0);
		}
		
		&:active {
			transform: scale(1.08) translateZ(0);
		}

		&:nth-child(1) {
			background-image: url('@/static/home-people1.png');
		}

		&:nth-child(2) {
			background-image: url('@/static/home-people2.png');
		}

		&:nth-child(3) {
			background-image: url('@/static/home-people3.png');
		}

		&:nth-child(4) {
			background-image: url('@/static/home-people4.png');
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
		}
	}

	@media (min-width: 1600px) {
		.category-item {
			height: 30rem;
			min-height: 350px;
		}
	}

	.category-item-clicked {
		transform: scale(1.1) translateZ(0) !important;
		z-index: 10;
	}

	.beach-view {
		width: 100vw;
		height: 57rem;
		background-image: url('@/static/home2.png');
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
		font-size: 0.9rem;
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
		font-size: 0.6rem;
		color: #666;
		text-align: center;
		margin-top: 2px;
		width: 100%;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		display: block;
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

	.detail-button:hover .arrow-icon {
		transform: translateX(3px);
	}

	.home-footer {
		width: 100%;
		margin-top: 10rem;
	}

	// 手机端适配
	@media (max-width: 720px) {
		.home-container {
			overflow-x: hidden;
			width: 100%;
			padding-bottom: 1rem;
		}

		.carousel-view {
			height: 35vh !important;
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
			
			&.carousel-switch-animation {
				animation: carouselSwitchScale 1s ease-in-out;
			}
		}

		:deep(.el-carousel) {
			width: 100vw !important;
			position: relative !important;
		}

		:deep(.el-carousel__container) {
			width: 100vw !important;
			position: relative !important;
		}

		:deep(.el-carousel-item) {
			width: 100vw !important;
			height: 68vh !important;
			position: relative !important;
		}

		:deep(.el-image) {
			width: 100vw !important;
			height: 35vh !important;
			object-fit: cover;
		}

		.home-part {
			height: 20vh;
			padding-top: 2rem;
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

		.detail-button {
			width: 40px;
			height: 10px;
			font-size: 0.3rem;
			padding: 4px 10px;
			border-radius: 20px;
			top: 35%;
		}

		.detail-text {
			font-size: 7.55rem;
		}

		.detail-button img {
			width: 4px;
			height: 4px;
		}

		.applicable-population {
			margin: 1rem 0 2rem 0;
			width: 100%;
			position: relative;
			z-index: 10;
		}

		.home-footer {
			width: 100%;
			margin-top: 10rem;
			background-color: orange;
		}

		.people-category {
			display: flex;
			flex-direction: row;
			justify-content: space-between;
			align-items: center;
			margin-top:1rem;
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
			flex: 1;
			height: 8rem;
			min-width: 0;
			min-height: 128px;
			-webkit-transform: translateZ(0);
			transform: translateZ(0);
			-webkit-backface-visibility: hidden;
			backface-visibility: hidden;
			background-size: cover;
			background-position: center;
			background-repeat: no-repeat;
			border-radius: 8px;
			overflow: hidden;
			
			&:hover {
				transform: scale(1.05) translateZ(0);
			}
			
			&:active {
				transform: scale(1.08) translateZ(0);
			}

			&:nth-child(1) {
				background-image: url('@/static/home-people1.png');
			}

			&:nth-child(2) {
				background-image: url('@/static/home-people2.png');
			}

			&:nth-child(3) {
				background-image: url('@/static/home-people2.png');
			}

			&:nth-child(4) {
				background-image: url('@/static/home-people2.png');
			}

			&.active {
				flex: 2;
				height: 300px;
				-webkit-transform: translateZ(0) scale(1);
				transform: translateZ(0) scale(1);
			}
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
			width: 85%;
			height: 17rem;
			margin: 6rem auto;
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
			font-size: 0.6rem;
		}

		.healthy-subtitle {
			font-size: 0.4rem;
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
			height: 35vh !important;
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
			
			&.carousel-switch-animation {
				animation: carouselSwitchScale 1s ease-in-out;
			}
		}

		:deep(.el-carousel) {
			width: 100vw !important;
			position: relative !important;
		}

		:deep(.el-carousel__container) {
			width: 100vw !important;
			position: relative !important;
		}

		:deep(.el-carousel-item) {
			width: 100vw !important;
			height: 68vh !important;
			position: relative !important;
		}

		:deep(.el-image) {
			width: 100vw !important;
			height: 35vh !important;
			object-fit: cover;
		}

		.home-part {
			height: 26vh;
			padding-top: 2rem;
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

		.detail-button {
			width: 40px;
			height: 10px;
			font-size: 0.3rem;
			padding: 4px 10px;
			border-radius: 20px;
			top: 35%;
		}

		.detail-text {
			font-size: 0.55rem;
		}

		.detail-button img {
			width: 4px;
			height: 4px;
		}

		.applicable-population {
			margin: 1rem 0 2rem 0;
			width: 100%;
			position: relative;
			z-index: 10;
		}

		.home-footer {
			width: 100%;
			margin-top: 10rem;
			position: relative;
			z-index: 1;
		}

		.people-category {
			display: flex;
			flex-direction: row;
			justify-content: space-between;
			align-items: center;
			margin-top:1rem;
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
			flex: 1;
			height: 8rem;
			min-width: 0;
			min-height: 128px;
			-webkit-transform: translateZ(0);
			transform: translateZ(0);
			-webkit-backface-visibility: hidden;
			backface-visibility: hidden;
			background-size: cover;
			background-position: center;
			background-repeat: no-repeat;
			border-radius: 8px;
			overflow: hidden;
			
			&:hover {
				transform: scale(1.05) translateZ(0);
			}
			
			&:active {
				transform: scale(1.08) translateZ(0);
			}

			&:nth-child(1) {
				background-image: url('@/static/home-people1.png');
			}

			&:nth-child(2) {
				background-image: url('@/static/home-people2.png');
			}

			&:nth-child(3) {
				background-image: url('@/static/home-people3.png');
			}

			&:nth-child(4) {
				background-image: url('@/static/home-people4.png');
			}

			&.active {
				flex: 2;
				height: 300px;
				-webkit-transform: translateZ(0) scale(1);
				transform: translateZ(0) scale(1);
			}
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
			height: 17rem;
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
			font-size: 0.6rem;
		}

		.healthy-subtitle {
			font-size: 0.4rem;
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

	// 轮播图样式
	:deep(.el-carousel) {
		width: 100vw !important;
	}

	:deep(.el-carousel__container) {
		width: 100vw !important;
	}

	:deep(.el-carousel-item) {
		width: 100vw !important;
	}

	:deep(.el-image) {
		width: 100vw !important;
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