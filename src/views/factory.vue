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
// 引入独立的工厂页面样式文件
@use '@/assets/styles/factory.scss';
</style>
