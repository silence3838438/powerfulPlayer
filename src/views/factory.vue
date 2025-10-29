<template>
	<div class="factory-container">
		<!-- 顶部工厂背景和标题 -->
		<div class="factory-bg animate-on-scroll" :style="{ backgroundImage: `url(${data.pageData.topImages.productBg})` }">
			<div class="factory-text">
				<h1 class="factory-title">了解工厂</h1>
				<p class="factory-subtitle">UNDERSTAND THE FACTORY</p>
			</div>
			<img :src="data.pageData.topImages.factory1" alt="工厂图片" class="factory-image" />
		</div>

		<!-- 工厂内容标签页 -->
		<div class="factory-table">
			<!-- 标签导航 -->
			<div class="tab-container animate-on-scroll">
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
			<!-- 使用 v-for 循环渲染所有标签页内容 -->
			<div 
				v-for="(tab, index) in data.pageData.tabs" 
				:key="tab.id"
				v-show="data.activeTab === index"
				class="content-item"
			>
				<!-- 顶部文字 -->
				<p class="paragraph animate-on-scroll" v-html="tab.topText"></p>
				
				<!-- 图片展示区 -->
				<div class="company-picture animate-on-scroll">
					<div v-for="picture in tab.images" :key="picture.id" class="company-image-item">
						<img :src="picture.src" :alt="picture.alt" class="company-image" />
					</div>
				</div>

				<!-- 工厂信息区块 -->
				<div 
					class="content-bg-image" 
					:style="{ backgroundImage: `url(${tab.infoBlock.backgroundImage})` }"
				>
					<div class="top-right-icons">
						<div v-for="icon in tab.infoBlock.icons" :key="icon.id" class="icon-item">
							<img :src="icon.src" :alt="icon.alt" class="icon-image" />
						</div>
					</div>
					<div class="top-right-title animate-on-scroll" v-html="tab.infoBlock.content"></div>
				</div>

				<!-- 资质区域 -->
				<div class="zizhi-view animate-on-scroll">
					<div class="zizhi-text">
						<h1 class="zizhi-title" v-html="tab.certification.title"></h1>
						<p class="zizhi-subtitle" v-html="tab.certification.subtitle"></p>
					</div>
				</div>
				<div class="zizhi-picture animate-on-scroll">
					<div 
						v-for="(picture, picIndex) in tab.certification.items" 
						:key="picture.id" 
						class="zizhi-image-item"
						:class="{ 'mobile-hidden': picIndex === 2 }"
					>
						<img :src="picture.src" :alt="picture.alt" class="zizhi-image" />
						<p v-if="picIndex !== 2" class="zizhi-text">{{ picture.text }}</p>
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
	import { reactive, watch, nextTick, onMounted } from 'vue'
	import Footer from '@/components/footer/index.vue'
	import { getImageUrl } from '@/constants'
	// import { getFactoryPageData } from '@/api'

	// ============ 数据管理 ============
	const data = reactive({
	// 接口返回的页面数据（后端API返回此结构）
	pageData: {
		// 顶部图片资源
		topImages: {
			factory1: getImageUrl('knowCompany.png'),
			productBg: getImageUrl('productBg.png')
		},
		
		// 标签数据
		tabs: [
		{
			id: 0,
			title: '工厂介绍',
			topText: '华大康成与浙江金佛手生物医药科技有限公司达成长期生产合作协议，工厂坐落于金华，是国内种植面积最大的地栽无公害金佛手种植示范基地，基地环境得天独厚，空气清新，水源纯净，为金佛手的生长营造了理想的环境。200余亩的种植面积，彰显了公司的规模与实力。基地完全依照GAP标准化管理，从土壤养护到果实采摘，每一个环节都严格把控，确保了金佛手的绿色、无污染品质。',
			images: [
				{ id: 1, src: getImageUrl('company1.png'), alt: '公司图片1' },
				{ id: 2, src: getImageUrl('company2.png'), alt: '公司图片2' }
			],
			infoBlock: {
				backgroundImage: getImageUrl('company3.png'),
				content: '金佛手生物医药以金佛手为媒，融合自然与科技，致力为大众带来健康福祉。<br>未来，金佛手生物医药秉持"以匠心做真品，用诚信闯天下"的经营理念，<br>不断开拓进取，为生物医药行业及健康产业贡献力量。',
				icons: [
					{ id: 1, src: getImageUrl('company-house.png'), alt: '公司' },
					{ id: 2, src: getImageUrl('company-award.png'), alt: '奖项' },
					{ id: 3, src: getImageUrl('company-location.png'), alt: '位置' }
				]
			},
			certification: {
				title: '公司资质',
				subtitle: 'COMPANY QULIFICATION',
				items: [
					{ id: 1, src: getImageUrl('zizhi1.png'), alt: '高新技术企业', text: '高新技术企业' },
					{ id: 2, src: getImageUrl('zizhi2.png'), alt: '食品生产许可证', text: '食品生产许可证' },
					{ id: 3, src: getImageUrl('zizhi3.png'), alt: '企业资质3', text: '' },
					{ id: 4, src: getImageUrl('zizhi4.png'), alt: 'HACCP企业证书', text: 'HACCP 企业证书' },
					{ id: 5, src: getImageUrl('zizhi5.png'), alt: 'HACCP质量管理认证', text: 'HACCP 质量管理认证' },
					{ id: 6, src: getImageUrl('zizhi6.png'), alt: 'HACCP食品安全认证', text: 'HACCP 食品安全认证' },
					{ id: 7, src: getImageUrl('zizhi7.png'), alt: 'ISO质量体系认证', text: 'ISO 质量体系认证' }
				]
			}
		},
		{
			id: 1,
			title: '种植基地',
			topText: '公司不仅有优质种植基地，还配备全国领先的生产加工设备，厂房面积近3.5万平方米。<br>完善配套设施与完整质量检测体系确保产品品质卓越，从原材料精心挑选到生产过程严格把控，金佛手生物医药以高标准要求自己，总投资超一亿元，只为提供最优质产品。',
			images: [
				{ id: 1, src: getImageUrl('zhongzhi1.png'), alt: '种植图片1' },
				{ id: 2, src: getImageUrl('zhongzhi2.png'), alt: '种植图片2' }
			],
			infoBlock: {
				backgroundImage: getImageUrl('company3.png'),
				content: '金佛手生物医药以金佛手为媒，融合自然与科技，致力为大众带来健康福祉。<br>未来，金佛手生物医药秉持"以匠心做真品，用诚信闯天下"的经营理念，<br>不断开拓进取，为生物医药行业及健康产业贡献力量。',
				icons: [
					{ id: 1, src: getImageUrl('company-house.png'), alt: '公司' },
					{ id: 2, src: getImageUrl('company-award.png'), alt: '奖项' },
					{ id: 3, src: getImageUrl('company-location.png'), alt: '位置' }
				]
			},
			certification: {
				title: '公司资质',
				subtitle: 'COMPANY QULIFICATION',
				items: [
					{ id: 1, src: getImageUrl('zizhi1.png'), alt: '高新技术企业', text: '高新技术企业' },
					{ id: 2, src: getImageUrl('zizhi2.png'), alt: '食品生产许可证', text: '食品生产许可证' },
					{ id: 3, src: getImageUrl('zizhi3.png'), alt: '企业资质3', text: '' },
					{ id: 4, src: getImageUrl('zizhi4.png'), alt: 'HACCP企业证书', text: 'HACCP 企业证书' },
					{ id: 5, src: getImageUrl('zizhi5.png'), alt: 'HACCP质量管理认证', text: 'HACCP 质量管理认证' },
					{ id: 6, src: getImageUrl('zizhi6.png'), alt: 'HACCP食品安全认证', text: 'HACCP 食品安全认证' },
					{ id: 7, src: getImageUrl('zizhi7.png'), alt: 'ISO质量体系认证', text: 'ISO 质量体系认证' }
				]
			}
		},
		{
			id: 2,
			title: '企业文化',
			topText: '金佛手生物医药以"诚信为本，品质至上"为核心价值观，践行在原材料选取和生产细节中，深知诚信待客户、以高品质产品回报社会赢得认可与信赖。<br>"创新进取，追求卓越"，专业研发团队与知名科研机构和高校合作，挖掘金佛手食用及药用价值，从普通食品、功能食品、保健食品、日化品及化妆品，凝聚着对健康的执着追求与创新努力。',
			images: [
				{ id: 1, src: getImageUrl('culture1.png'), alt: '企业文化图片1' },
				{ id: 2, src: getImageUrl('culture2.png'), alt: '企业文化图片2' }
			],
			infoBlock: {
				backgroundImage: getImageUrl('company3.png'),
				content: '金佛手生物医药以金佛手为媒，融合自然与科技，致力为大众带来健康福祉。<br>未来，金佛手生物医药秉持"以匠心做真品，用诚信闯天下"的经营理念，<br>不断开拓进取，为生物医药行业及健康产业贡献力量。',
				icons: [
					{ id: 1, src: getImageUrl('company-house.png'), alt: '公司' },
					{ id: 2, src: getImageUrl('company-award.png'), alt: '奖项' },
					{ id: 3, src: getImageUrl('company-location.png'), alt: '位置' }
				]
			},
			certification: {
				title: '公司资质',
				subtitle: 'COMPANY QULIFICATION',
				items: [
					{ id: 1, src: getImageUrl('zizhi1.png'), alt: '高新技术企业', text: '高新技术企业' },
					{ id: 2, src: getImageUrl('zizhi2.png'), alt: '食品生产许可证', text: '食品生产许可证' },
					{ id: 3, src: getImageUrl('zizhi3.png'), alt: '企业资质3', text: '' },
					{ id: 4, src: getImageUrl('zizhi4.png'), alt: 'HACCP企业证书', text: 'HACCP 企业证书' },
					{ id: 5, src: getImageUrl('zizhi5.png'), alt: 'HACCP质量管理认证', text: 'HACCP 质量管理认证' },
					{ id: 6, src: getImageUrl('zizhi6.png'), alt: 'HACCP食品安全认证', text: 'HACCP 食品安全认证' },
					{ id: 7, src: getImageUrl('zizhi7.png'), alt: 'ISO质量体系认证', text: 'ISO 质量体系认证' }
				]
			}
		}
		]
	},
	
	// 状态管理（前端交互状态，不从接口获取）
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

	// ============ API调用 ============
	/**
	 * 获取工厂页面数据
	 * 注意：目前仅调用API不赋值，继续使用写死的数据，方便后续接口联调
	 */
	// const fetchFactoryData = async () => {
	// 	try {
	// 		const response = await getFactoryPageData()
	// 		console.log('✅ 工厂页面API调用成功，返回数据：', response)
	// 		// TODO: 后续接口联调时，将response.data赋值给data.pageData
	// 		// data.pageData = response.data
	// 	} catch (error) {
	// 		console.error('❌ 工厂页面API调用失败：', error)
	// 	}
	// }

	// ============ 生命周期 ============
	onMounted(() => {
		// 调用工厂页面数据接口（不赋值，继续使用写死数据）
		// fetchFactoryData()
		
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
