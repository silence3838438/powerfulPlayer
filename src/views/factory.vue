<template>
	<div class="factory-container">
		<!-- 顶部工厂背景和标题 -->
		<div class="factory-bg animate-on-scroll" :style="{ backgroundImage: `url(${data.images.productBg})` }">
			<div class="factory-text">
				<h1 class="factory-title">了解工厂</h1>
				<p class="factory-subtitle">UNDERSTAND THE FACTORY</p>
			</div>
			<img :src="data.images.factory1" alt="工厂图片" class="factory-image" />
		</div>

		<!-- 工厂内容标签页 -->
		<div class="factory-table">
			<!-- 标签导航 -->
			<div class="tab-container animate-on-scroll">
			<div 
				v-for="(tab, index) in data.tabs" 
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
			<!-- 使用 v-for 循环渲染所有标签页内容 -->
			<div 
				v-for="(tab, index) in data.tabs" 
				:key="tab.id"
				v-show="data.activeTab === index"
				class="content-item"
			>
				<!-- 循环渲染每个标签的内容区块 -->
				<template v-for="(section, sectionIndex) in tab.sections" :key="sectionIndex">
					<!-- 段落文本 -->
					<p 
						v-if="section.type === 'paragraph'" 
						:class="[section.className, 'animate-on-scroll']"
						v-html="section.content"
					></p>
					
					<!-- 图片展示区 -->
					<div 
						v-else-if="section.type === 'images'" 
						:class="[section.className, 'animate-on-scroll']"
					>
						<div v-for="picture in section.items" :key="picture.id" class="company-image-item">
							<img :src="picture.src" :alt="picture.alt" class="company-image" />
						</div>
					</div>

					<!-- 工厂信息区块 -->
					<div 
						v-else-if="section.type === 'infoBlock'" 
						class="content-bg-image" 
						:style="{ backgroundImage: `url(${section.backgroundImage})` }"
					>
						<div class="top-right-icons">
							<div v-for="icon in section.icons" :key="icon.id" class="icon-item">
								<img :src="icon.src" :alt="icon.alt" class="icon-image" />
							</div>
						</div>
						<div class="top-right-title animate-on-scroll" v-html="section.content"></div>
					</div>

					<!-- 资质区域 -->
					<template v-else-if="section.type === 'certification'">
					<div class="zizhi-view animate-on-scroll">
						<div class="zizhi-text">
								<h1 class="zizhi-title" v-html="section.title"></h1>
								<p class="zizhi-subtitle" v-html="section.subtitle"></p>
						</div>
					</div>
					<div class="zizhi-picture animate-on-scroll">
							<div 
								v-for="(picture, picIndex) in section.items" 
								:key="picture.id" 
								class="zizhi-image-item"
								:class="{ 'mobile-hidden': picIndex === 2 }"
							>
							<img :src="picture.src" :alt="picture.alt" class="zizhi-image" />
								<p v-if="picIndex !== 2" class="zizhi-text">{{ picture.text }}</p>
						</div>
					</div>
					</template>
				</template>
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
	import { reactive, watch, nextTick, onMounted } from 'vue'
	import Footer from '@/components/footer/index.vue'
	import { getImageUrl } from '@/constants'

	// ============ 统一数据管理 ============
	const data = reactive({
	// 图片资源配置（页面顶部通用图片）
	images: {
		factory1: getImageUrl('knowCompany.png'),
		productBg: getImageUrl('productBg.png')
	},
		
	// 标签数据（统一格式，所有section字段一致，便于API返回）
	tabs: [
		{
			id: 0,
			title: '工厂介绍',
			sections: [
				{
					type: 'paragraph',
					className: 'paragraph',
					content: '华大康成与浙江金佛手生物医药科技有限公司达成长期生产合作协议，工厂坐落于金华，是国内种植面积最大的地栽无公害金佛手种植示范基地，基地环境得天独厚，空气清新，水源纯净，为金佛手的生长营造了理想的环境。200余亩的种植面积，彰显了公司的规模与实力。基地完全依照GAP标准化管理，从土壤养护到果实采摘，每一个环节都严格把控，确保了金佛手的绿色、无污染品质。',
					title: '',
					subtitle: '',
					backgroundImage: '',
					items: [],
					icons: []
				},
				{
					type: 'images',
					className: 'company-picture',
					content: '',
					title: '',
					subtitle: '',
					backgroundImage: '',
					items: [
						{ id: 1, src: getImageUrl('company1.png'), alt: '公司图片1' },
						{ id: 2, src: getImageUrl('company2.png'), alt: '公司图片2' }
					],
					icons: []
				},
				{
					type: 'infoBlock',
					className: '',
					content: '金佛手生物医药以金佛手为媒，融合自然与科技，致力为大众带来健康福祉。<br>未来，金佛手生物医药秉持"以匠心做真品，用诚信闯天下"的经营理念，<br>个断开拍进取，为生物医约行业及健康产业页献力量',
					title: '',
					subtitle: '',
					backgroundImage: getImageUrl('company3.png'),
					items: [],
					icons: [
						{ id: 1, src: getImageUrl('company-house.png'), alt: '公司' },
						{ id: 2, src: getImageUrl('company-award.png'), alt: '奖项' },
						{ id: 3, src: getImageUrl('company-location.png'), alt: '位置' }
					]
				},
				{
					type: 'certification',
					className: '',
					content: '',
					title: '公司资质',
					subtitle: 'COMPANY QULIFICATION',
					backgroundImage: '',
					items: [
						{ id: 1, src: getImageUrl('zizhi1.png'), alt: '高新技术企业', text: '高新技术企业' },
						{ id: 2, src: getImageUrl('zizhi2.png'), alt: '食品生产许可证', text: '食品生产许可证' },
						{ id: 3, src: getImageUrl('zizhi3.png'), alt: '企业资质3', text: '' },
						{ id: 4, src: getImageUrl('zizhi4.png'), alt: 'HACCP企业证书', text: 'HACCP 企业证书' },
						{ id: 5, src: getImageUrl('zizhi5.png'), alt: 'HACCP质量管理认证', text: 'HACCP 质量管理认证' },
						{ id: 6, src: getImageUrl('zizhi6.png'), alt: 'HACCP食品安全认证', text: 'HACCP 食品安全认证' },
						{ id: 7, src: getImageUrl('zizhi7.png'), alt: 'ISO质量体系认证', text: 'ISO 质量体系认证' }
					],
					icons: []
				}
			]
		},
		{
			id: 1,
			title: '种植基地',
			sections: [
				{
					type: 'paragraph',
					className: 'paragraph',
					content: '公司不仅有优质种植基地，还配备全国领先的生产加工设备，厂房面积近3.5万平方米。<br>完善配套设施与完整质量检测体系确保产品品质卓越，从原材料精心挑选到生产过程严格把控，金佛手生物医药以高标准要求自己，总投资超一亿元，只为提供最优质产品。',
					title: '',
					subtitle: '',
					backgroundImage: '',
					items: [],
					icons: []
				},
				{
					type: 'images',
					className: 'company-picture',
					content: '',
					title: '',
					subtitle: '',
					backgroundImage: '',
					items: [
						{ id: 1, src: getImageUrl('zhongzhi1.png'), alt: '种植图片1' },
						{ id: 2, src: getImageUrl('zhongzhi2.png'), alt: '种植图片2' }
					],
					icons: []
				},
				{
					type: 'infoBlock',
					className: '',
					content: '金佛手生物医药以金佛手为媒，融合自然与科技，致力为大众带来健康福祉。<br>未来，金佛手生物医药秉持"以匠心做真品，用诚信闯天下"的经营理念，<br>个断开拍进取，为生物医约行业及健康产业页献力量',
					title: '',
					subtitle: '',
					backgroundImage: getImageUrl('company3.png'),
					items: [],
					icons: [
						{ id: 1, src: getImageUrl('company-house.png'), alt: '公司' },
						{ id: 2, src: getImageUrl('company-award.png'), alt: '奖项' },
						{ id: 3, src: getImageUrl('company-location.png'), alt: '位置' }
					]
				},
				{
					type: 'certification',
					className: '',
					content: '',
					title: '公司资质',
					subtitle: 'COMPANY QULIFICATION',
					backgroundImage: '',
					items: [
						{ id: 1, src: getImageUrl('zizhi1.png'), alt: '高新技术企业', text: '高新技术企业' },
						{ id: 2, src: getImageUrl('zizhi2.png'), alt: '食品生产许可证', text: '食品生产许可证' },
						{ id: 3, src: getImageUrl('zizhi3.png'), alt: '企业资质3', text: '' },
						{ id: 4, src: getImageUrl('zizhi4.png'), alt: 'HACCP企业证书', text: 'HACCP 企业证书' },
						{ id: 5, src: getImageUrl('zizhi5.png'), alt: 'HACCP质量管理认证', text: 'HACCP 质量管理认证' },
						{ id: 6, src: getImageUrl('zizhi6.png'), alt: 'HACCP食品安全认证', text: 'HACCP 食品安全认证' },
						{ id: 7, src: getImageUrl('zizhi7.png'), alt: 'ISO质量体系认证', text: 'ISO 质量体系认证' }
					],
					icons: []
				}
			]
		},
		{
			id: 2,
			title: '企业文化',
			sections: [
				{
					type: 'paragraph',
					className: 'paragraph',
					content: '金佛手生物医药以"诚信为本，品质至上"为核心价值观，践行在原材料选取和生产细节中，深知诚信待客户、以高品质产品回报社会赢得认可与信赖。<br>"创新进取，追求卓越"，专业研发团队与知名科研机构和高校合作，挖掘金佛手食用及药用价值，从普通食品、功能食品、保健食品、日化品及化妆品，凝聚着对健康的执着追求与创新努力。',
					title: '',
					subtitle: '',
					backgroundImage: '',
					items: [],
					icons: []
				},
				{
					type: 'images',
					className: 'company-picture',
					content: '',
					title: '',
					subtitle: '',
					backgroundImage: '',
					items: [
						{ id: 1, src: getImageUrl('culture1.png'), alt: '企业文化图片1' },
						{ id: 2, src: getImageUrl('culture2.png'), alt: '企业文化图片2' }
					],
					icons: []
				},
				{
					type: 'infoBlock',
					className: '',
					content: '金佛手生物医药以金佛手为媒，融合自然与科技，致力为大众带来健康福祉。<br>未来，金佛手生物医药秉持"以匠心做真品，用诚信闯天下"的经营理念，<br>个断开拍进取，为生物医约行业及健康产业页献力量',
					title: '',
					subtitle: '',
					backgroundImage: getImageUrl('company3.png'),
					items: [],
					icons: [
						{ id: 1, src: getImageUrl('company-house.png'), alt: '公司' },
						{ id: 2, src: getImageUrl('company-award.png'), alt: '奖项' },
						{ id: 3, src: getImageUrl('company-location.png'), alt: '位置' }
					]
				},
				{
					type: 'certification',
					className: '',
					content: '',
					title: '公司资质',
					subtitle: 'COMPANY QULIFICATION',
					backgroundImage: '',
					items: [
						{ id: 1, src: getImageUrl('zizhi1.png'), alt: '高新技术企业', text: '高新技术企业' },
						{ id: 2, src: getImageUrl('zizhi2.png'), alt: '食品生产许可证', text: '食品生产许可证' },
						{ id: 3, src: getImageUrl('zizhi3.png'), alt: '企业资质3', text: '' },
						{ id: 4, src: getImageUrl('zizhi4.png'), alt: 'HACCP企业证书', text: 'HACCP 企业证书' },
						{ id: 5, src: getImageUrl('zizhi5.png'), alt: 'HACCP质量管理认证', text: 'HACCP 质量管理认证' },
						{ id: 6, src: getImageUrl('zizhi6.png'), alt: 'HACCP食品安全认证', text: 'HACCP 食品安全认证' },
						{ id: 7, src: getImageUrl('zizhi7.png'), alt: 'ISO质量体系认证', text: 'ISO 质量体系认证' }
					],
					icons: []
				}
			]
		}
	],
		
		// 状态管理
		activeTab: 0
	})

	// ============ 方法 ============
	/**
	 * 切换标签页
	 * @param {number} index - 标签索引
	 */
	const switchTab = (index) => {
		data.activeTab = index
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
