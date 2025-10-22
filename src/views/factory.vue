<template>
	<div class="factory-container">
		<!-- 顶部工厂背景和标题 -->
		<div class="factory-bg animate-on-scroll" :style="{ backgroundImage: `url(${images.productBg})` }">
			<div class="factory-text">
				<h1 class="factory-title">了解工厂</h1>
				<p class="factory-subtitle">UNDERSTAND THE FACTORY</p>
			</div>
			<img :src="images.factory1" alt="工厂图片" class="factory-image" />
		</div>

		<!-- 工厂内容标签页 -->
		<div class="factory-table">
			<!-- 标签导航 -->
			<div class="tab-container animate-on-scroll">
				<div v-for="(tab, index) in tabs" :key="index" class="tab-item" :class="{ active: activeTab === index }"
					@click="switchTab(index)">
					{{ tab.title }}
				</div>
			</div>

			<!-- 标签内容 -->
			<div class="tab-content">
				<!-- 工厂介绍 -->
				<div v-if="activeTab === 0" class="content-item">
					<p class="animate-on-scroll" v-html="factoryContent.tab0.mainText"></p>
					<div class="company-picture animate-on-scroll">
						<div v-for="picture in companyPictures" :key="picture.id" class="company-image-item">
							<img :src="picture.src" :alt="picture.alt" class="company-image" />
						</div>
					</div>

					<!-- 工厂信息区块 -->
					<div class="content-bg-image" :style="{ backgroundImage: `url(${images.company3})` }">
						<div class="top-right-icons">
							<div v-for="icon in topRightIcons" :key="icon.id" class="icon-item">
								<img :src="icon.src" :alt="icon.alt" class="icon-image" />
							</div>
						</div>
						<div class="top-right-title animate-on-scroll" v-html="factoryContent.tab0.topRightText"></div>
					</div>

					<!-- 资质区域 -->
					<div class="zizhi-view animate-on-scroll">
						<div class="zizhi-text">
							<h1 class="zizhi-title" v-html="factoryContent.tab0.zizhiTitle"></h1>
							<p class="zizhi-subtitle" v-html="factoryContent.tab0.zizhiSubtitle"></p>
						</div>
					</div>
					<div class="zizhi-picture animate-on-scroll">
						<div v-for="(picture, index) in ziZhiPictures" :key="picture.id" class="zizhi-image-item"
							:class="{ 'mobile-hidden': index === 2 }">
							<img :src="picture.src" :alt="picture.alt" class="zizhi-image" />
							<p v-if="index !== 2" class="zizhi-text">{{ getZizhiText(index) }}</p>
						</div>
					</div>
				</div>

				<!-- 种植基地 -->
				<div v-if="activeTab === 1" class="content-item">
					<p class="animate-on-scroll" v-html="factoryContent.tab1.mainText"></p>
					<div class="company-picture animate-on-scroll">
						<div v-for="picture in zhongZhiPictures" :key="picture.id" class="company-image-item">
							<img :src="picture.src" :alt="picture.alt" class="company-image" />
						</div>
					</div>

					<div class="content-bg-image" :style="{ backgroundImage: `url(${images.company3})` }">
						<div class="top-right-icons">
							<div v-for="icon in topRightIcons" :key="icon.id" class="icon-item">
								<img :src="icon.src" :alt="icon.alt" class="icon-image" />
							</div>
						</div>
						<div class="top-right-title animate-on-scroll" v-html="factoryContent.tab1.topRightText"></div>
					</div>

					<div class="zizhi-view animate-on-scroll">
						<div class="zizhi-text">
							<h1 class="zizhi-title" v-html="factoryContent.tab1.zizhiTitle"></h1>
							<p class="zizhi-subtitle" v-html="factoryContent.tab1.zizhiSubtitle"></p>
						</div>
					</div>
					<div class="zizhi-picture animate-on-scroll">
						<div v-for="(picture, index) in ziZhiPictures" :key="picture.id" class="zizhi-image-item"
							:class="{ 'mobile-hidden': index === 2 }">
							<img :src="picture.src" :alt="picture.alt" class="zizhi-image" />
							<p v-if="index !== 2" class="zizhi-text">{{ getZizhiText(index) }}</p>
						</div>
					</div>
				</div>

				<!-- 企业文化 -->
				<div v-if="activeTab === 2" class="content-item">
					<p class="animate-on-scroll" v-html="factoryContent.tab2.mainText"></p>
					<div class="company-picture animate-on-scroll">
						<div v-for="picture in culturePictures" :key="picture.id" class="company-image-item">
							<img :src="picture.src" :alt="picture.alt" class="company-image" />
						</div>
					</div>

					<div class="content-bg-image" :style="{ backgroundImage: `url(${images.company3})` }">
						<div class="top-right-icons">
							<div v-for="icon in topRightIcons" :key="icon.id" class="icon-item">
								<img :src="icon.src" :alt="icon.alt" class="icon-image" />
							</div>
						</div>
						<div class="top-right-title animate-on-scroll" v-html="factoryContent.tab2.topRightText"></div>
					</div>

					<div class="zizhi-view animate-on-scroll">
						<div class="zizhi-text">
							<h1 class="zizhi-title" v-html="factoryContent.tab2.zizhiTitle"></h1>
							<p class="zizhi-subtitle" v-html="factoryContent.tab2.zizhiSubtitle"></p>
						</div>
					</div>
					<div class="zizhi-picture animate-on-scroll">
						<div v-for="(picture, index) in ziZhiPictures" :key="picture.id" class="zizhi-image-item"
							:class="{ 'mobile-hidden': index === 2 }">
							<img :src="picture.src" :alt="picture.alt" class="zizhi-image" />
							<p v-if="index !== 2" class="zizhi-text">{{ getZizhiText(index) }}</p>
						</div>
					</div>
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
	import {
		ref,
		watch,
		nextTick,
		onMounted
	} from 'vue'
	import Footer from '@/components/footer/index.vue'
	import {
		getImageUrl
	} from '@/constants'

	// ============ 图片资源 ============
	const images = {
		factory1: getImageUrl('knowCompany.png'),
		company1: getImageUrl('company1.png'),
		company2: getImageUrl('company2.png'),
		company3: getImageUrl('company3.png'),
		productBg: getImageUrl('productBg.png'),
		zhongzhi1: getImageUrl('zhongzhi1.png'),
		zhongzhi2: getImageUrl('zhongzhi2.png'),
		culture1: getImageUrl('culture1.png'),
		culture2: getImageUrl('culture2.png'),
		companyHouse: getImageUrl('company-house.png'),
		companyAward: getImageUrl('company-award.png'),
		companyLocation: getImageUrl('company-location.png'),
		zizhi1: getImageUrl('zizhi1.png'),
		zizhi2: getImageUrl('zizhi2.png'),
		zizhi3: getImageUrl('zizhi3.png'),
		zizhi4: getImageUrl('zizhi4.png'),
		zizhi5: getImageUrl('zizhi5.png'),
		zizhi6: getImageUrl('zizhi6.png'),
		zizhi7: getImageUrl('zizhi7.png')
	}

	// ============ 标签数据 ============
	const tabs = [{
			title: '工厂介绍'
		},
		{
			title: '种植基地'
		},
		{
			title: '企业文化'
		}
	]

	// ============ 图片数据 ============
	const companyPictures = [{
			id: 1,
			src: images.company1,
			alt: '公司图片1'
		},
		{
			id: 2,
			src: images.company2,
			alt: '公司图片2'
		}
	]

	const zhongZhiPictures = [{
			id: 1,
			src: images.zhongzhi1,
			alt: '种植图片1'
		},
		{
			id: 2,
			src: images.zhongzhi2,
			alt: '种植图片2'
		}
	]

	const culturePictures = [{
			id: 1,
			src: images.culture1,
			alt: '企业文化图片1'
		},
		{
			id: 2,
			src: images.culture2,
			alt: '企业文化图片2'
		}
	]

	const topRightIcons = [{
			id: 1,
			src: images.companyHouse,
			alt: '公司'
		},
		{
			id: 2,
			src: images.companyAward,
			alt: '奖项'
		},
		{
			id: 3,
			src: images.companyLocation,
			alt: '位置'
		}
	]

	const ziZhiPictures = [{
			id: 1,
			src: images.zizhi1,
			alt: '高新技术企业'
		},
		{
			id: 2,
			src: images.zizhi2,
			alt: '食品生产许可证'
		},
		{
			id: 3,
			src: images.zizhi3,
			alt: '企业资质3'
		},
		{
			id: 4,
			src: images.zizhi4,
			alt: 'HACCP企业证书'
		},
		{
			id: 5,
			src: images.zizhi5,
			alt: 'HACCP质量管理认证'
		},
		{
			id: 6,
			src: images.zizhi6,
			alt: 'HACCP食品安全认证'
		},
		{
			id: 7,
			src: images.zizhi7,
			alt: 'ISO质量体系认证'
		}
	]

	// ============ 工厂内容数据 ============
	const factoryContent = {
		tab0: {
			mainText: '华大康成与浙江金佛手生物医药科技有限公司达成长期生产合作协议，工厂坐落于金华，是国内种植面积最大的地栽无公害金佛手种植示范基地，基地环境得天独厚，空气清新，水源纯净，为金佛手的生长营造了理想的环境。200余亩的种植面积，彰显了公司的规模与实力。基地完全依照GAP标准化管理，从土壤养护到果实采摘，每一个环节都严格把控，确保了金佛手的绿色、无污染品质。',
			topRightText: '金佛手生物医药以金佛手为媒，融合自然与科技，致力为大众带来健康福祉。<br>未来，金佛手生物医药秉持"以匠心做真品，用诚信闯天下"的经营理念，<br>个断开拍进取，为生物医约行业及健康产业页献力量',
			zizhiTitle: '公司资质',
			zizhiSubtitle: 'COMPANY QULIFICATION'
		},
		tab1: {
			mainText: '公司不仅有优质种植基地，还配备全国领先的生产加工设备，厂房面积近3.5万平方米。<br>完善配套设施与完整质量检测体系确保产品品质卓越，从原材料精心挑选到生产过程严格把控，金佛手生物医药以高标准要求自己，总投资超一亿元，只为提供最优质产品。',
			topRightText: '华大康成种植基地以现代化农业技术为支撑，融合传统种植智慧与现代科技，致力为消费者提供优质农产品。<br>未来，华大康成种植基地秉持"绿色种植，品质为先"的发展理念，<br>持续创新种植技术，为农业现代化和食品安全贡献重要力量',
			zizhiTitle: '公司资质',
			zizhiSubtitle: 'COMPANY QULIFICATION'
		},
		tab2: {
			mainText: '金佛手生物医药以"诚信为本，品质至上"为核心价值观，践行在原材料选取和生产细节中，深知诚信待客户、以高品质产品回报社会赢得认可与信赖。<br>"创新进取，追求卓越"，专业研发团队与知名科研机构和高校合作，挖掘金佛手食用及药用价值，从普通食品、功能食品、保健食品、日化品及化妆品，凝聚着对健康的执着追求与创新努力。',
			topRightText: '金佛手生物医药以金佛手为媒，融合自然与科技，致力为大众带来健康福祉。<br>未来，金佛手生物医药秉持"以匠心做真品，用诚信闯天下"的经营理念，<br>个断开拍进取，为生物医约行业及健康产业页献力量',
			zizhiTitle: '公司资质',
			zizhiSubtitle: 'COMPANY QULIFICATION'
		}
	}

	// ============ 状态管理 ============
	const activeTab = ref(0)

	// ============ 方法 ============
	const switchTab = (index) => {
		activeTab.value = index
	}

	const getZizhiText = (index) => {
		const texts = [
			'高新技术企业',
			'食品生产许可证',
			'',
			'HACCP 企业证书',
			'HACCP 质量管理认证',
			'HACCP 食品安全认证',
			'ISO 质量体系认证'
		]
		return texts[index]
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

	// 监听标签切换，重新初始化动画
	watch(activeTab, () => {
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
		// 初始化滚动动画
		setTimeout(() => {
			initScrollAnimation()
		}, 100)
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
	.factory-container {
		padding: 0;
		min-height: 100vh;
		background-color: #f5f5f5;
		margin-top: 60px;
	}

	// ============ 顶部工厂背景区 ============
	.factory-bg {
		height: 45vh;
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		position: relative;
	}

	.factory-text {
		position: absolute;
		top: 50px;
		text-align: center;
		z-index: 2;
	}

	.factory-title {
		font-size: 1.1rem;
		font-weight: bold;
		color: #333;
		margin: 0 0 5px 0;
		font-family: 'Arial Black', Arial, sans-serif;
	}

	.factory-subtitle {
		font-size: 0.8rem;
		color: #999;
		margin: 0;
	}

	.factory-image {
		max-width: calc(100% - 9rem);
		max-height: 100%;
		object-fit: contain;
		margin-top: 200px;
		@include hover-scale;
	}

	// ============ 标签页区域 ============
	.factory-table {
		max-width: 1200px;
		margin: 130px auto;
		background-color: #fff;
	}

	.tab-container {
		display: flex;
		border-bottom: 1px solid #e0e0e0;
		margin-bottom: 2rem;
		flex-direction: row;
		justify-content: center;
	}

	.tab-item {
		padding: 1rem 2rem;
		cursor: pointer;
		font-size: 1.1rem;
		color: #666;
		border-bottom: 3px solid transparent;
		transition: all 0.3s ease;
		position: relative;

		&::after {
			content: '';
			position: absolute;
			bottom: -3px;
			left: 50%;
			transform: translateX(-50%);
			width: 0;
			height: 3px;
			background-color: #ccc;
			transition: all 0.3s ease;
		}

		&:hover {
			color: #72B84A;

			&::after {
				width: 100px;
			}
		}

		&.active {
			color: #72B84A;
			font-weight: bold;

			&::after {
				width: 100px;
				background-color: #72B84A;
			}
		}
	}

	.tab-content {
		min-height: 200px;
		padding: 0 1rem;
	}

	.content-item p {
		color: #666666;
		line-height: 1.6rem;
		font-size: 0.9rem;
		text-align: center;
		max-width: 800px;
		margin: 0 auto;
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

	// ============ 公司图片展示 ============
	.company-picture {
		display: flex;
		justify-content: center;
		gap: 20px;
		margin: 3rem 10px;
		flex-wrap: wrap;
		width: calc(100% - 20px);
	}

	.company-image-item {
		perspective: 1000px;
		transition: transform 0.3s ease;

		&:hover {
			transform: translateY(-10px) rotateX(5deg) rotateY(5deg);

			.company-image {
				box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
				transform: scale(1.05);
			}
		}
	}

	.company-image {
		width: calc((100vw - 190px) / 2);
		height: 230px;
		object-fit: cover;
		border-radius: 10px;
		transition: all 0.3s ease;
		transform-style: preserve-3d;
	}

	// ============ 内容背景图和图标 ============
	.content-bg-image {
		background-repeat: no-repeat;
		background-size: 100%;
		width: 100vw;
		height: 40rem;
		margin-top: -4rem;
		margin-left: calc(-50vw + 50%);
		margin-right: calc(-50vw + 50%);
		position: relative;
		@include hover-scale;
	}

	.top-right-icons {
		position: absolute;
		top: 5rem;
		right: 6.5rem;
		display: flex;
		gap: 10px;
		z-index: 10;
	}

	.icon-item {
		width: 20px;
		height: 20px;
		cursor: pointer;
		transition: transform 0.3s ease;

		&:hover {
			transform: scale(1.2);
		}
	}

	.icon-image {
		width: 100%;
		height: 100%;
		object-fit: contain;
		@include hover-scale;
	}

	.top-right-title {
		position: absolute;
		top: 10rem;
		right: 6rem;
		color: #333;
		font-size: 0.75rem;
		line-height: 1.8rem;
		text-align: right;
		max-width: 450px;
		z-index: 10;
	}

	// ============ 资质展示区 ============
	.zizhi-view {
		height: 6rem;
		display: flex;
		justify-content: center;
		align-items: center;
		background-color: transparent;
		padding-top: 2.5rem;
		width: 100vw;
		margin-left: calc(-50vw + 50%);
	}

	.zizhi-text {
		text-align: center;
	}

	.zizhi-title {
		font-size: 1.3rem;
		font-weight: bold;
		color: #333;
		margin: 0 0 5px 0;
		font-family: 'Arial Black', Arial, sans-serif;
	}

	.zizhi-subtitle {
		font-size: 1.1rem;
		color: #999;
		margin: 0;
	}

	.zizhi-picture {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-start;
		gap: 20px;
		padding: 0.6rem 3rem 0rem 7rem;
		background-color: transparent;
	}

	.zizhi-image-item {
		width: 13rem;
		height: auto;
		overflow: visible;
		border-radius: 8px;
		transition: transform 0.3s ease;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 10px;

		&:nth-child(3) {
			width: 22rem;
		}

		&:nth-child(7) {
			order: 8;
		}

		&:hover {
			transform: scale(1.05);
		}

		.zizhi-text {
			text-align: center;
			font-size: 0.8rem;
			color: #333;
			margin: 0.5rem 0 0 0;
			line-height: 1.2;
			display: block;
		}
	}

	.zizhi-image {
		background-repeat: no-repeat;
		background-size: 100%;
		width: 13rem;
		height: 10rem;
		@include hover-scale;
	}

	// ============ 页脚 ============
	.home-footer {
		width: 100%;
		margin-top: 2rem;
	}

	// ============ 响应式设计 ============
	// 大屏PC适配
	@media (min-width: 1200px) {
		.factory-bg {
			height: 55vh;
		}

		.factory-title {
			font-size: 1.6rem !important;
		}

		.factory-subtitle {
			font-size: 1rem !important;
			margin-top: 1rem;
		}

		.factory-image {
			margin-top: 270px;
			max-width: calc(100% - 12rem);
		}

		.factory-table {
			margin: 150px auto;
			width: 100vw;
			margin-left: calc(-50vw + 50%);
			margin-right: calc(-50vw + 50%);
			max-width: none;
			background-color: transparent;
		}

		.tab-container {
			margin-bottom: 3rem;
			padding: 0 2rem;
		}

		.tab-item {
			font-size: 1.4rem;
			padding: 1.5rem 3rem;
		}

		.content-item p {
			font-size: 1.1rem;
			margin: 2rem auto;
			padding: 0 2rem;
			line-height: 2;
		}

		.company-picture {
			flex-wrap: nowrap;
			gap: 50px;
			justify-content: center;
			overflow-x: auto;
			margin: 3rem 4rem;
			width: calc(100% - 8rem);
			padding: 20px 0;
		}

		.company-image {
			width: 500px;
			height: 300px;
			flex-shrink: 0;
			background: transparent;
		}

		.company-image-item:hover {
			transform: translateY(-5px) rotateX(5deg) rotateY(5deg);

			.company-image {
				box-shadow: none;
			}
		}

		.content-bg-image {
			height: 45rem;
			margin-top: -2rem;
		}

		.top-right-icons .icon-item {
			width: 30px;
			height: 30px;
		}

		.top-right-title {
			font-size: 1rem !important;
			line-height: 2rem !important;
			max-width: 550px !important;
		}

		.zizhi-view {
			height: 7rem;
			padding-top: 6.5rem;
		}

		.zizhi-title {
			font-size: 1.5rem;
			margin: 0;
		}

		.zizhi-subtitle {
			margin-top: -5px;
		}

		.zizhi-picture {
			display: grid;
			grid-template-columns: 1fr 1fr 1fr 1fr;
			grid-template-rows: auto auto;
			gap: 40px;
			row-gap: 20px;
			padding: 2rem 8rem;
			justify-content: center;
		}

		.zizhi-image-item {
			width: 100%;
			max-width: 280px;

			&:nth-child(1),
			&:nth-child(2) {
				margin-top: 2rem;
			}

			&:nth-child(1) {
				grid-column: 1;
				grid-row: 1;
			}

			&:nth-child(2) {
				grid-column: 2;
				grid-row: 1;
			}

			&:nth-child(3) {
				grid-column: 3;
				grid-row: 1;
				width: 100%;
				max-width: 140px;

				.zizhi-image {
					width: 41rem;
					height: 450px;
					object-fit: cover;
					margin-left: auto;
					margin-right: 0;
					margin-top: -12rem;
				}
			}

			&:nth-child(4) {
				grid-column: 1;
				grid-row: 2;
			}

			&:nth-child(5) {
				grid-column: 2;
				grid-row: 2;
			}

			&:nth-child(6) {
				grid-column: 3;
				grid-row: 2;
			}

			&:nth-child(7) {
				grid-column: 4;
				grid-row: 2;
			}

			.zizhi-text {
				font-size: 1.1rem;
				color: #666666;
				margin: 1.5rem 0 0 0;
			}
		}

		.zizhi-image {
			width: 100%;
			height: 10rem;
		}
	}

	// 超大屏PC适配
	@media (min-width: 1600px) {
		.factory-bg {
			height: 60vh;
		}

		.factory-subtitle {
			font-size: 1.1rem !important;
		}

		.factory-image {
			margin-top: 340px;
			max-width: calc(100% - 15rem);
		}

		.factory-table {
			margin: 200px auto;
		}

		.tab-container {
			margin-bottom: 4rem;
			padding: 0 3rem;
		}

		.tab-item {
			font-size: 1.5rem;
			padding: 2rem 4rem;
		}

		.content-item p {
			margin: 3rem auto;
			padding: 0 3rem;
		}

		.company-picture {
			gap: 70px;
			padding: 25px 0;
		}

		.company-image {
			width: 550px;
			height: 330px;
		}

		.content-bg-image {
			height: 50rem;
			margin-top: 0;
		}

		.top-right-icons .icon-item {
			width: 35px;
			height: 35px;
		}

		.top-right-title {
			font-size: 1.1rem !important;
			line-height: 2.3rem !important;
			max-width: 650px !important;
		}

		.zizhi-view {
			height: 8rem;
			padding-top: 7.5rem;
		}

		.zizhi-title {
			font-size: 1.7rem;
		}

		.zizhi-picture {
			gap: 25px;
			row-gap: 80px;
			padding: 2rem 10rem;
		}

		.zizhi-image-item {
			max-width: 320px;

			&:nth-child(3) {
				max-width: 160px;
			}

			.zizhi-text {
				font-size: 1.2rem;
				margin: 1.8rem 0 0 0;
			}
		}

		.zizhi-image {
			height: 12rem;
		}
	}

	// 中等手机适配
	@media (max-width: 720px) {
		.factory-container {
			overflow-x: hidden;
		}

		.factory-bg {
			height: 34vh !important;
		}

		.factory-text {
			top: 35px;
		}

		.factory-title {
			font-size: 1.2rem;
		}

		.factory-subtitle {
			font-size: 0.7rem;
		}

		.factory-image {
			max-width: calc(100% - 5rem);
			width: 95% !important;
			height: 160px !important;
			object-fit: cover;
			margin-top: 5rem !important;
			margin-bottom: 0.5rem;
			border-radius: 15px;
		}

		.factory-table {
			margin: 1rem auto;
			padding: 1rem;
		}

		.tab-container {
			flex-direction: row;
			gap: 5px;
			justify-content: center;
			flex-wrap: wrap;
		}

		.tab-item {
			padding: 0.6rem 0.8rem;
			font-size: 1rem;
			text-align: center;
			min-width: 100px;
		}

		.content-item p {
			font-size: 0.8rem !important;
			text-align: center;
		}

		.company-picture {
			flex-direction: column;
			gap: 15px;
		}

		.company-image {
			width: 100% !important;
			height: 200px;
		}

		.content-bg-image {
			height: 20rem;
			margin-top: -2rem;
		}

		.top-right-icons {
			top: 3rem;
			right: 2rem;
		}

		.icon-item {
			width: 30px;
			height: 30px;
		}

		.top-right-title {
			top: 6rem;
			right: 2rem;
			font-size: 0.7rem !important;
			line-height: 1.6rem !important;
			max-width: 400px;
		}

		.zizhi-view {
			width: 100vw;
			margin-left: calc(-50vw + 50%);
		}

		.zizhi-picture {
			flex-direction: row;
			flex-wrap: wrap;
			justify-content: space-between;
			padding: 1rem;
			gap: 10px;
			margin-top: -0.5rem;
		}

		.zizhi-image-item {
			width: calc(50% - 25px) !important;
			margin-bottom: 15px;

			&:nth-child(3) {
				width: calc(50% - 25px) !important;
			}
			.zizhi-text { font-size: 0.9rem !important;margin-top: 1rem;}
		}

		.zizhi-image {
			width: 100% !important;
			height: 8rem !important;
		}

		.mobile-hidden {
			display: none !important;
		}
	}

	// 小屏手机适配
	@media (max-width: 480px) {
		.factory-bg {
			height: 36vh !important;
		}

		.factory-text {
			top: 30px;
		}

		.factory-title {
			font-size: 1.1rem;
		}

		.factory-image {
			max-width: calc(100% - 2rem);
			width: 95% !important;
			height: 150px !important;
			margin-top: 5.5rem !important;
			margin-bottom: 0.8rem;
			border-radius: 12px;
		}

		.factory-table {
			margin: 0rem auto;
		}

		.tab-container {
			gap: 3px;
		}

		.tab-item {
			padding: 0.5rem 0.6rem;
			font-size: 0.9rem;
			min-width: 80px;
		}

		.icon-item {
			width: 25px;
			height: 25px;
		}

		.content-bg-image {
			height: 15rem;
		}

		.top-right-title {
			font-size: 0.7rem;
			line-height: 1.1rem !important;
			max-width: 350px;
		}

		.zizhi-picture {
			display: grid;
			grid-template-columns: 1fr 1fr;
			gap: 8px;
			padding: 1rem;
			margin-top: -0.5rem;
		}

		.zizhi-image-item {
			width: 100% !important;

			&:nth-child(3) {
				width: 100% !important;
			}
		}

		.zizhi-image {
			height: 7rem !important;
		}
	}
</style>