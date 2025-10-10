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
			companyIntro: '华大康成作为大成电子商务旗下专注健康领域的核心品牌，隶属大成医药科技控股有限公司，深耕医疗行业二十年，<br>始终致力于整合健康科技与优质产品，为消费者提供全方位健康生活解决方案。公司产品矩阵丰富，<br>涵盖医疗产品、保健产品、饮料食品及香水香氛等多品类，满足不同消费群体对健康与品质生活的需求。',
			leadHealthy: '引领健康产业•打造百年品牌',
			teamIntro: '公司拥有一支高素质的研发与学术团队，其中研发团队50余人，学术团队20余人，依托强大的科研实力和持续的创新能力,不断推动产品研发与技术升级。',
			techIntro: '华大康成坚持以科技为驱动，以品质为基石，致力于成为大健康领域值得信赖的领先品牌。'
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
		width: 100vw;
		height: 7rem; // 增加高度
		background-color: #f5f5f5;
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		box-sizing: border-box;
		font-size: 0.8rem;
		line-height: 2;
		color: #666666;
		margin-left: calc(-50vw + 50%);
		margin-right: calc(-50vw + 50%);
		margin-top: 1rem;
		padding: 1rem 2rem; // 增加内边距
	}
	.aboutUs-tech{
		background-color: white;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding-bottom: 2rem;
	}
	.leadHealthy{
		background-color: #6FBA45;
		border-radius: 25px;
		font-size: 1.2rem;
		color: white;
		padding: 8px 6rem;
		margin-top: 2rem;
	}
	.leadHealthy-introduce{
		margin-top: 2rem;
		color: #666666;
		font-size: 0.8rem;
		text-align: left;
		line-height: 2;
		padding: 1rem 2rem; // 增加内边距
		max-width: 800px; // 限制最大宽度
	}
	.tech-introduce{
		margin-top: 1.5rem;
		width: 100vw;
		height: 3rem; // 增加高度
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		box-sizing: border-box;
		font-size: 0.8rem;
		line-height: 1.6;
		color: #666666;
		margin-left: calc(-50vw + 50%);
		margin-right: calc(-50vw + 50%);
		padding: 1rem 2rem; // 增加内边距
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
			height: 6rem;
			font-size: 0.7rem;
			padding: 1.5rem;
			margin-top: 2rem;
		}

		.aboutUs-tech {
			padding: 1rem;
			margin-top: 1rem;
		}

		.leadHealthy {
			font-size: 1rem;
			padding: 6px 3rem;
			margin-top: 1rem;
		}

		.leadHealthy-introduce {
			font-size: 0.7rem;
			margin-top: 1rem;
			line-height: 1.5;
		}

		.tech-introduce {
			height: 1.2rem;
			font-size: 0.7rem;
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
			height: 5rem;
			font-size: 0.7rem;
			padding: 3rem 3rem;
			margin-top: 2rem;
		}

		.leadHealthy {
			font-size: 0.8rem;
			padding: 4px 2rem;
		}

		.leadHealthy-introduce {
			font-size: 0.7rem;
		}

		.tech-introduce {
			height: 1rem;
			font-size: 0.7rem;
		}

		.home-footer {
			width: 100%;
			margin-top: 2rem;
		}
	}
</style>