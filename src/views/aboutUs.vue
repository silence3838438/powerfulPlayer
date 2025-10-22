<template>
	<div class="about-container">
		<!-- 公司介绍区 -->
		<div class="aboutUs-lou">
			<img :src="data.images.aboutUs1" alt="关于华大康成" class="aboutUs-image animate-on-scroll" />
			<div class="aboutUs-text animate-on-scroll" v-html="data.content.companyIntro"></div>
		</div>

		<!-- 技术与服务区 -->
		<div class="aboutUs-tech">
			<div class="leadHealthy animate-on-scroll" v-html="data.content.leadHealthy"></div>
			<div class="leadHealthy-introduce animate-on-scroll" v-html="data.content.teamIntro"></div>
			<div class="tech-image">
				<img :src="data.images.aboutUs2" alt="技术团队" class="aboutUs-image animate-on-scroll" />
			</div>
			<div class="tech-introduce animate-on-scroll" v-html="data.content.techIntro"></div>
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

// ============ 统一数据管理 ============
const data = reactive({
	// 图片资源配置
	images: {
		aboutUs1: getImageUrl('aboutUs1.png'),
		aboutUs2: getImageUrl('aboutUs2.png')
	},
	
	// 内容数据
	content: {
		companyIntro: '华大康成是南京大成电子商务有限公司旗下品牌，该品牌致力于打造大健康生态圈。品牌聚焦于健康领域，旨在帮助用户实现健康目标的使命与愿景。 华大康成 APP 是品牌的重要载体，依托南京大成医药科技发展有限公司的雄厚背景，为用户带来多元化的大健康产品和良好的使用体验。',
		leadHealthy: '引领健康产业•打造百年品牌',
		teamIntro: '华大康成APP是一款致力于打造大健康生态圈的网络专业化私域平台，由南京大成电子商务有限公司的专业团队自主研发，集商城、用户服务与管理等功能于一体，将用户、代理商与产品商业周期紧密连接，具有界面简洁明了，操作方便快捷等特点。平台拥有丰富的产品资源、优质的供应商和高效的物流服务，为用户带来多元化的大健康产品和良好的使用体验',
		techIntro: '华大康成团队深入调研，创新研发，使得应用具有如下优势和特点：市场洞察：团队深耕消费心理学、销售心理学、利润分配体系和销售管理体系，精准把握市场动态。数据运营：实现了实时监控并深入分析，为业务稳定运行、发现潜在商机、优化运营策略、提高决策效率和盈利能力提供了坚实基础和有力保障。客户服务：持续了解客户需求，满足用户期望，深入分析解决问题，不断优化和进步。'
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
.about-container {
	padding: 0;
	min-height: 100vh;
	background-color: #f5f5f5;
	margin-top: 60px;
}

// ============ 公司介绍区 ============
.aboutUs-lou {
	width: 100%;
	display: flex;
	flex-direction: column;
	align-items: center;
}

.aboutUs-image {
	width: 100vw;
	height: 36.0625rem;
	object-fit: cover;
	margin-left: calc(-50vw + 50%);
	margin-right: calc(-50vw + 50%);
	@include hover-scale;
}

.aboutUs-text {
	width: 100%;
	max-width: 1200px;
	min-height: 8rem;
	background-color: #f5f5f5;
	display: flex;
	align-items: center;
	justify-content: center;
	text-align: center;
	box-sizing: border-box;
	font-size: 1.1rem;
	line-height: 1.8;
	color: #666666;
	margin: 2rem auto;
	padding: 2rem 3rem;
	border-radius: 15px;
}

// ============ 技术与服务区 ============
.aboutUs-tech {
	background-color: white;
	display: flex;
	flex-direction: column;
	align-items: center;
	width: 100vw;
}

.leadHealthy {
	background-color: #6FBA45;
	border-radius: 25px;
	font-size: 1.3rem;
	color: white;
	padding: 12px 4rem;
	margin: 3rem 0 1rem 0;
	text-align: center;
	font-weight: bold;
	box-shadow: 0 4px 15px rgba(111, 186, 69, 0.3);
}

.leadHealthy-introduce {
	margin: 1rem 1rem;
	color: #666666;
	font-size: 1.1rem;
	text-align: center;
	line-height: 1.8;
	padding: 2rem;
	max-width: 900px;
	width: calc(100% - 2rem);
}

.tech-image {
	margin-top: 1.5rem;
}

.tech-introduce {
	margin: 2rem 0;
	width: 100%;
	max-width: 1000px;
	min-height: 4rem;
	display: flex;
	align-items: center;
	justify-content: center;
	text-align: center;
	box-sizing: border-box;
	font-size: 1.1rem;
	line-height: 1.8;
	color: #666666;
	padding: 2rem 3rem;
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

// ============ 页脚 ============
.home-footer {
	width: 100%;
	margin-top: 2rem;
}

// ============ 响应式设计 ============
// 大屏PC适配
@media (min-width: 1200px) {
	.aboutUs-text,
	.leadHealthy-introduce,
	.tech-introduce {
		line-height: 2 !important;
	}
}

// 超大屏PC适配
@media (min-width: 1600px) {
	.aboutUs-text,
	.leadHealthy-introduce,
	.tech-introduce {
		line-height: 2 !important;
	}
}

// 中等手机适配
@media (max-width: 720px) {
	.about-container {
		overflow-x: hidden;
	}
	
	.aboutUs-lou {
		margin-bottom: 0.5rem;
	}
	
	.aboutUs-image {
		height: 14rem;
	}
	
	.aboutUs-text {
		display: block !important;
		min-height: 0 !important;
		font-size: 0.8rem !important;
		padding: 0.8rem 1rem !important;
		margin: 1rem 1.5rem !important;
		width: calc(100% - 3rem) !important;
		max-width: calc(100% - 3rem) !important;
		line-height: 1.8 !important;
		box-sizing: border-box !important;
	}
	
	.aboutUs-tech {
		margin: 0;
		width: 100%;
	}
	
	.leadHealthy {
		font-size: 1.1rem;
		padding: 10px 2rem;
		margin: 2rem 0 0 0;
	}
	
	.leadHealthy-introduce {
		font-size: 0.8rem !important;
		padding: 0.8rem 2rem !important;
		line-height: 1.8 !important;
		box-sizing: border-box !important;
	}
	
	.tech-image {
		margin-top: 0.8rem !important;
	}
	
	.tech-introduce {
		display: block !important;
		min-height: 0 !important;
		font-size: 0.8rem !important;
		margin: 0.8rem 1.5rem !important;
		padding: 0.8rem 1rem !important;
		width: calc(100% - 3rem) !important;
		max-width: calc(100% - 3rem) !important;
		line-height: 1.8 !important;
		box-sizing: border-box !important;
	}
}

// 小屏手机适配
@media (max-width: 480px) {
	.aboutUs-lou {
		margin-bottom: 0.3rem;
	}
	
	.aboutUs-image {
		height: 15rem;
	}
	
	.aboutUs-text {
		display: block !important;
		min-height: 0 !important;
		font-size: 0.8rem !important;
		padding: 0.6rem 1rem !important;
		margin: 0.8rem 1.2rem !important;
		width: calc(100% - 2.4rem) !important;
		max-width: calc(100% - 2.4rem) !important;
		line-height: 1.5 !important;
		box-sizing: border-box !important;
	}
	
	.leadHealthy {
		font-size: 0.9rem;
		padding: 8px 1.5rem;
		margin: 0.8rem 0;
	}
	
	.leadHealthy-introduce {
		font-size: 0.8rem !important;
		margin: 0.6rem 1.2rem !important;
		padding: 0.6rem 1rem !important;
		width: calc(100% - 2.4rem) !important;
		max-width: calc(100% - 2.4rem) !important;
		line-height: 1.5 !important;
		box-sizing: border-box !important;
	}
	
	.tech-image {
		margin-top: 0.6rem !important;
	}
	
	.tech-introduce {
		display: block !important;
		min-height: 0 !important;
		font-size: 0.8rem !important;
		margin: 0.6rem 1.2rem !important;
		padding: 0.6rem 1rem !important;
		width: calc(100% - 2.4rem) !important;
		max-width: calc(100% - 2.4rem) !important;
		line-height: 1.5 !important;
		box-sizing: border-box !important;
	}
}
</style>
