<template>
	<div class="about-container">
		<!-- 公司介绍区 -->
		<div class="aboutUs-lou">
			<img 
				:src="data.pageData.companyIntro.image" 
				alt="关于华大康成" 
				class="aboutUs-image animate-on-scroll" 
			/>
			<div class="aboutUs-text animate-on-scroll" v-html="data.pageData.companyIntro.content"></div>
		</div>

		<!-- 技术与服务区 -->
		<div class="aboutUs-tech">
			<div class="leadHealthy animate-on-scroll" v-html="data.pageData.techService.title"></div>
			<div class="leadHealthy-introduce animate-on-scroll" v-html="data.pageData.techService.subtitle"></div>
			<div class="tech-image">
				<img 
					:src="data.pageData.techService.image" 
					alt="技术团队" 
					class="aboutUs-image animate-on-scroll" 
				/>
			</div>
			<div class="tech-introduce animate-on-scroll" v-html="data.pageData.techService.content"></div>
		</div>

		<!-- 页脚 -->
		<div class="home-footer">
			<Footer :isFixed="false" />
		</div>
	</div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import Footer from '@/components/footer/index.vue'
import { getImageUrl } from '@/constants'
// import { getAboutUsPageData } from '@/api'

// ============ 数据管理 ============
const data = reactive({
	// 接口返回的页面数据（后端API返回此结构）
	pageData: {
		// 公司介绍区
		companyIntro: {
			image: getImageUrl('aboutUs1.png'),
			content: '华大康成是南京大成电子商务有限公司旗下品牌，该品牌致力于打造大健康生态圈。品牌聚焦于健康领域，旨在帮助用户实现健康目标的使命与愿景。 华大康成 APP 是品牌的重要载体，依托南京大成医药科技发展有限公司的雄厚背景，为用户带来多元化的大健康产品和良好的使用体验。'
		},
		
		// 技术与服务区
		techService: {
			title: '引领健康产业•打造百年品牌',
			subtitle: '华大康成APP是一款致力于打造大健康生态圈的网络专业化私域平台，由南京大成电子商务有限公司的专业团队自主研发，集商城、用户服务与管理等功能于一体，将用户、代理商与产品商业周期紧密连接，具有界面简洁明了，操作方便快捷等特点。平台拥有丰富的产品资源、优质的供应商和高效的物流服务，为用户带来多元化的大健康产品和良好的使用体验',
			image: getImageUrl('aboutUs2.png'),
			content: '华大康成团队深入调研，创新研发，使得应用具有如下优势和特点：市场洞察：团队深耕消费心理学、销售心理学、利润分配体系和销售管理体系，精准把握市场动态。数据运营：实现了实时监控并深入分析，为业务稳定运行、发现潜在商机、优化运营策略、提高决策效率和盈利能力提供了坚实基础和有力保障。客户服务：持续了解客户需求，满足用户期望，深入分析解决问题，不断优化和进步。'
		}
	}
})

// ============ 滚动动画 ============
/**
 * 初始化滚动动画观察器
 */
const initScrollAnimation = () => {
	const observerOptions = {
		threshold: 0,
		rootMargin: '0px 0px 150px 0px'  // 提前150px触发动画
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

// ============ API调用 ============
/**
 * 获取关于我们页面数据
 * 注意：目前仅调用API不赋值，继续使用写死的数据，方便后续接口联调
 */
// const fetchAboutUsData = async () => {
// 	try {
// 		const response = await getAboutUsPageData()
// 		console.log('✅ 关于我们页面API调用成功，返回数据：', response)
// 		// TODO: 后续接口联调时，将response.data赋值给data.pageData
// 		// data.pageData = response.data
// 	} catch (error) {
// 		console.error('❌ 关于我们页面API调用失败：', error)
// 	}
// }

// ============ 生命周期 ============
onMounted(() => {
	// 调用关于我们页面数据接口（不赋值，继续使用写死数据）
	// fetchAboutUsData()
	
	// 初始化滚动动画
	setTimeout(() => {
		initScrollAnimation()
	}, 100)
})
</script>

<style lang="scss" scoped>
// 引入独立的关于我们页面样式文件
@use '@/assets/styles/aboutUs.scss';
</style>
