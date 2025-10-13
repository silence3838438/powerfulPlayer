<template>
	<div class="about-container">
		<div class="aboutUs-lou">
			<img :src="data.aboutUsImages[0].src" :alt="data.aboutUsImages[0].alt" class="aboutUs-image" />
			<div class="aboutUs-text" v-html="data.aboutUsContent.companyIntro">
			</div>
		</div>
		<div class="aboutUs-tech">
			<div class="leadHealthy" v-html="data.aboutUsContent.leadHealthy">
			</div>
			<div class="leadHealthy-introduce" v-html="data.aboutUsContent.teamIntro">
			</div>
			<div style="margin-top: 1.5rem;">
				<img :src="data.aboutUsImages[1].src" :alt="data.aboutUsImages[1].alt" class="aboutUs-image" />
			</div>
			<div class="tech-introduce" v-html="data.aboutUsContent.techIntro">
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
		reactive
	} from 'vue'
	import aboutUs1 from '@/static/aboutUs1.png'
	import aboutUs2 from '@/static/aboutUs2.png'
	import Footer from '@/components/footer/index.vue'

	// 统一数据管理
	const data = reactive({
		// 关于华大康成图片数据
		aboutUsImages: [
			{ id: 1, src: aboutUs1, alt: '关于华大康成1' },
			{ id: 2, src: aboutUs2, alt: '关于华大康成2' }
		],
		// 关于华大康成文字内容
		aboutUsContent: {
			companyIntro: '华大康成是南京大成电子商务有限公司旗下品牌，该品牌致力于打造大健康生态圈。品牌聚焦于健康领域，旨在帮助用户实现健康目标的使命与愿景。 华大康成 APP 是品牌的重要载体，依托南京大成医药科技发展有限公司的雄厚背景，为用户带来多元化的大健康产品和良好的使用体验。<br>华大康成APP是一款致力于打造大健康生态圈的网络专业化私域平台，由南京大成电子商务有限公司的专业团队自主研发，集商城、用户服务与管理等功能于一体，将用户、代理商与产品商业周期紧密连接，具有界面简洁明了，操作方便快捷等特点。平台拥有丰富的产品资源、优质的供应商和高效的物流服务，为用户带来多元化的大健康产品和良好的使用体验<br>华大康成团队深入调研，创新研发，使得应用具有如下优势和特点：<br>市场洞察：团队深耕消费心理学、销售心理学、利润分配体系和销售管理体系，精准把握市场动态。<br>数据运营：实现了实时监控并深入分析，为业务稳定运行、发现潜在商机、优化运营策略、提高决策效率和盈利能力提供了坚实基础和有力保障。<br>客户服务：持续了解客户需求，满足用户期望，深入分析解决问题，不断优化和进步。',
			leadHealthy: '引领健康产业•打造百年品牌',
			teamIntro: '华大康成是南京大成电子商务有限公司旗下品牌，该品牌致力于打造大健康生态圈。品牌聚焦于健康领域，旨在帮助用户实现健康目标的使命与愿景。 华大康成 APP 是品牌的重要载体，依托南京大成医药科技发展有限公司的雄厚背景，为用户带来多元化的大健康产品和良好的使用体验。<br>华大康成APP是一款致力于打造大健康生态圈的网络专业化私域平台，由南京大成电子商务有限公司的专业团队自主研发，集商城、用户服务与管理等功能于一体，将用户、代理商与产品商业周期紧密连接，具有界面简洁明了，操作方便快捷等特点。平台拥有丰富的产品资源、优质的供应商和高效的物流服务，为用户带来多元化的大健康产品和良好的使用体验<br>华大康成团队深入调研，创新研发，使得应用具有如下优势和特点：<br>市场洞察：团队深耕消费心理学、销售心理学、利润分配体系和销售管理体系，精准把握市场动态。<br>数据运营：实现了实时监控并深入分析，为业务稳定运行、发现潜在商机、优化运营策略、提高决策效率和盈利能力提供了坚实基础和有力保障。<br>客户服务：持续了解客户需求，满足用户期望，深入分析解决问题，不断优化和进步。',
			techIntro: '华大康成是南京大成电子商务有限公司旗下品牌，该品牌致力于打造大健康生态圈。品牌聚焦于健康领域，旨在帮助用户实现健康目标的使命与愿景。 华大康成 APP 是品牌的重要载体，依托南京大成医药科技发展有限公司的雄厚背景，为用户带来多元化的大健康产品和良好的使用体验。<br>华大康成APP是一款致力于打造大健康生态圈的网络专业化私域平台，由南京大成电子商务有限公司的专业团队自主研发，集商城、用户服务与管理等功能于一体，将用户、代理商与产品商业周期紧密连接，具有界面简洁明了，操作方便快捷等特点。平台拥有丰富的产品资源、优质的供应商和高效的物流服务，为用户带来多元化的大健康产品和良好的使用体验<br>华大康成团队深入调研，创新研发，使得应用具有如下优势和特点：<br>市场洞察：团队深耕消费心理学、销售心理学、利润分配体系和销售管理体系，精准把握市场动态。<br>数据运营：实现了实时监控并深入分析，为业务稳定运行、发现潜在商机、优化运营策略、提高决策效率和盈利能力提供了坚实基础和有力保障。<br>客户服务：持续了解客户需求，满足用户期望，深入分析解决问题，不断优化和进步。',
		}
	})
	
	
</script>

<style lang="scss" scoped>
	.about-container {
		padding: 0;
		min-height: 100vh;
		background-color: #f5f5f5;
		margin-top: 60px;
	}

	.aboutUs-lou {
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.aboutUs-image {
		width: 100vw;
		height: 36.0625rem; // 849px
		object-fit: cover;
		margin-left: calc(-50vw + 50%);
		margin-right: calc(-50vw + 50%);
		transition: transform 0.6s ease;
		cursor: pointer;
	}

	.aboutUs-image:hover {
		transform: scale(1.05) translateZ(0);
	}

	.aboutUs-image:active {
		transform: scale(1.08) translateZ(0);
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
		font-size: 0.9rem;
		line-height: 1.8;
		color: #666666;
		margin: 2rem auto;
		padding: 2rem 3rem;
		border-radius: 15px;
	}
	.aboutUs-tech{
		background-color: white;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 3rem 2rem;
		width: 100vw;
		margin-left: calc(-50vw + 50%);
		margin-right: calc(-50vw + 50%);
	}
	.leadHealthy{
		background-color: #6FBA45;
		border-radius: 25px;
		font-size: 1.3rem;
		color: white;
		padding: 12px 4rem;
		margin: 2rem 0;
		text-align: center;
		font-weight: bold;
		box-shadow: 0 4px 15px rgba(111, 186, 69, 0.3);
	}
	.leadHealthy-introduce{
		margin: 2rem 0;
		color: #666666;
		font-size: 0.9rem;
		text-align: center;
		line-height: 1.8;
		padding: 2rem;
		max-width: 900px;
		width: 100%;
	}
	.tech-introduce{
		margin: 2rem 0;
		width: 100%;
		max-width: 1000px;
		min-height: 4rem;
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		box-sizing: border-box;
		font-size: 0.9rem;
		line-height: 1.8;
		color: #666666;
		padding: 2rem 3rem;
	}

	.home-footer {
		width: 100%;
		margin-top: 2rem;
	}

	// 手机端适配
	@media (max-width: 720px) {
		.about-container {
			overflow-x: hidden;
		}

		.aboutUs-lou {
			margin-bottom: 2rem;
		}

		.aboutUs-image {
			height: 14rem;
			transition: transform 0.6s ease;
			cursor: pointer;
		}

		.aboutUs-image:hover {
			transform: scale(1.05) translateZ(0);
		}

		.aboutUs-image:active {
			transform: scale(1.08) translateZ(0);
		}

		.aboutUs-text {
			min-height: 6rem;
			font-size: 0.8rem;
			padding: 1.5rem;
			margin: 2rem 1rem;
			max-width: calc(100% - 2rem);
		}

		.aboutUs-tech {
			padding: 2rem 1rem;
			margin: 0;
			width: 100vw;
			margin-left: calc(-50vw + 50%);
			margin-right: calc(-50vw + 50%);
		}

		.leadHealthy {
			font-size: 1.1rem;
			padding: 10px 2rem;
			margin: 1.5rem 0;
			text-align: center;
		}

		.leadHealthy-introduce {
			font-size: 0.8rem;
			margin: 1.5rem 1rem;
			line-height: 1.6;
			padding: 1.5rem;
			text-align: center;
			max-width: calc(100% - 2rem);
		}

		.tech-introduce {
			min-height: 3rem;
			font-size: 0.8rem;
			margin: 1.5rem 1rem;
			padding: 1.5rem;
			text-align: center;
			max-width: calc(100% - 2rem);
		}

		.home-footer {
			width: 100%;
			margin-top: 2rem;
		}
	}

	@media (max-width: 480px) {
		.aboutUs-image {
			height: 15rem;
			transition: transform 0.6s ease;
			cursor: pointer;
		}

		.aboutUs-image:hover {
			transform: scale(1.05) translateZ(0);
		}

		.aboutUs-image:active {
			transform: scale(1.08) translateZ(0);
		}

		.aboutUs-text {
			min-height: 5rem;
			font-size: 0.75rem;
			padding: 1.5rem;
			margin: 2rem 0.5rem;
			max-width: calc(100% - 1rem);
		}

		.leadHealthy {
			font-size: 0.9rem;
			padding: 8px 1.5rem;
			margin: 1rem 0;
			text-align: center;
		}

		.leadHealthy-introduce {
			font-size: 0.75rem;
			margin: 1rem 0.5rem;
			padding: 1rem;
			text-align: center;
			max-width: calc(100% - 1rem);
		}

		.tech-introduce {
			min-height: 2.5rem;
			font-size: 0.75rem;
			margin: 1rem 0.5rem;
			padding: 1rem;
			text-align: center;
			max-width: calc(100% - 1rem);
		}

		.home-footer {
			width: 100%;
			margin-top: 2rem;
		}
	}
</style>