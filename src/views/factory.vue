<template>
	<div class="factory-container">
		<div class="factory-bg" :style="{ backgroundImage: `url(${productBg})` }">
			<div class="factory-text">
				<h1 class="factory-title">了解工厂</h1>
				<p class="factory-subtitle">UNDERSTAND THE FACTORY</p>
			</div>
			<img :src="factory1" alt="工厂图片" class="factory-image" />
		</div>
		<div class="factory-table">
			<div class="tab-container">
				<div v-for="(tab, index) in data.tabs" :key="index" class="tab-item" :class="{ active: data.activeTab === index }"
					@click="switchTab(index)">
					{{ tab.title }}
				</div>
			</div>
			<div class="tab-content">
				<div v-if="data.activeTab === 0" class="content-item">
					<p v-html="data.factoryContent.tab0.mainText"></p>
					<div class="company-picture">
						<div v-for="picture in data.companyPictures" :key="picture.id" class="company-image-item">
							<img :src="picture.src" :alt="picture.alt" class="company-image" />
						</div>
					</div>
					<div class="content-bg-image" :style="{ backgroundImage: `url(${company3})` }">
						<div class="top-right-icons">
							<div v-for="icon in data.topRightIcons" :key="icon.id" class="icon-item">
								<img :src="icon.src" :alt="icon.alt" class="icon-image" />
							</div>
						</div>
						<div class="top-right-title" v-html="data.factoryContent.tab0.topRightText"></div>
					</div>
					<div class="zizhi-view">
						<div class="zizhi-text">
							<h1 class="zizhi-title" v-html="data.factoryContent.tab0.zizhiTitle"></h1>
							<p class="zizhi-subtitle" v-html="data.factoryContent.tab0.zizhiSubtitle"></p>
						</div>
					</div>
					<div class="zizhi-picture">
						<div v-for="(picture, index) in data.ziZhiPictures" :key="picture.id" class="zizhi-image-item" :class="{ 'mobile-hidden': index === 2 }">
							<img :src="picture.src" :alt="picture.alt" class="zizhi-image" />
							<p v-if="index !== 2" class="zizhi-text">{{ getZizhiText(index) }}</p>
						</div>
					</div>
				</div>
				<div v-if="data.activeTab === 1" class="content-item">
					<p v-html="data.factoryContent.tab1.mainText"></p>
					<div class="company-picture">
						<div v-for="picture in data.zhongZhiPictures" :key="picture.id" class="company-image-item">
							<img :src="picture.src" :alt="picture.alt" class="company-image" />
						</div>
					</div>
					<div class="content-bg-image" :style="{ backgroundImage: `url(${company3})` }">
						<div class="top-right-icons">
							<div v-for="icon in data.topRightIcons" :key="icon.id" class="icon-item">
								<img :src="icon.src" :alt="icon.alt" class="icon-image" />
							</div>
						</div>
						<div class="top-right-title" v-html="data.factoryContent.tab1.topRightText"></div>
					</div>
					<div class="zizhi-view">
						<div class="zizhi-text">
							<h1 class="zizhi-title" v-html="data.factoryContent.tab1.zizhiTitle"></h1>
							<p class="zizhi-subtitle" v-html="data.factoryContent.tab1.zizhiSubtitle"></p>
						</div>
					</div>
					<div class="zizhi-picture">
						<div v-for="(picture, index) in data.ziZhiPictures" :key="picture.id" class="zizhi-image-item" :class="{ 'mobile-hidden': index === 2 }">
							<img :src="picture.src" :alt="picture.alt" class="zizhi-image" />
							<p v-if="index !== 2" class="zizhi-text">{{ getZizhiText(index) }}</p>
						</div>
					</div>
				</div>
				<div v-if="data.activeTab === 2" class="content-item">
					<p v-html="data.factoryContent.tab2.mainText"></p>
					<div class="company-picture">
						<div v-for="picture in data.culturePictures" :key="picture.id" class="company-image-item">
							<img :src="picture.src" :alt="picture.alt" class="company-image" />
						</div>
					</div>
					<div class="content-bg-image" :style="{ backgroundImage: `url(${company3})` }">
						<div class="top-right-icons">
							<div v-for="icon in data.topRightIcons" :key="icon.id" class="icon-item">
								<img :src="icon.src" :alt="icon.alt" class="icon-image" />
							</div>
						</div>
						<div class="top-right-title" v-html="data.factoryContent.tab2.topRightText"></div>
					</div>
					<div class="zizhi-view">
						<div class="zizhi-text">
							<h1 class="zizhi-title" v-html="data.factoryContent.tab2.zizhiTitle"></h1>
							<p class="zizhi-subtitle" v-html="data.factoryContent.tab2.zizhiSubtitle"></p>
						</div>
					</div>
					<div class="zizhi-picture">
						<div v-for="(picture, index) in data.ziZhiPictures" :key="picture.id" class="zizhi-image-item" :class="{ 'mobile-hidden': index === 2 }">
							<img :src="picture.src" :alt="picture.alt" class="zizhi-image" />
							<p v-if="index !== 2" class="zizhi-text">{{ getZizhiText(index) }}</p>
						</div>
					</div>
				</div>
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
	import Footer from '@/components/footer/index.vue'
	import { getImageUrl } from '@/constants'
	
	// 图片资源 URL
	const zhongzhi1 = getImageUrl('zhongzhi1.png')
	const zhongzhi2 = getImageUrl('zhongzhi2.png')
	const culture1 = getImageUrl('culture1.png')
	const culture2 = getImageUrl('culture2.png')
	const factory1 = getImageUrl('knowCompany.png')
	const factory2 = getImageUrl('product2.png')
	const company1 = getImageUrl('company1.png')
	const company2 = getImageUrl('company2.png')
	const company3 = getImageUrl('company3.png')
	const email = getImageUrl('email.png')
	const wechat = getImageUrl('wechat.png')
	const earth = getImageUrl('earth.png')
	const zizhi1 = getImageUrl('zizhi1.png')
	const zizhi2 = getImageUrl('zizhi2.png')
	const zizhi3 = getImageUrl('zizhi3.png')
	const zizhi4 = getImageUrl('zizhi4.png')
	const zizhi5 = getImageUrl('zizhi5.png')
	const zizhi6 = getImageUrl('zizhi6.png')
	const zizhi7 = getImageUrl('zizhi7.png')
	const companyHouse = getImageUrl('company-house.png')
	const companyAward = getImageUrl('company-award.png')
	const companyLocation = getImageUrl('company-location.png')
	const productBg = getImageUrl('productBg.png')
	
	// 统一数据管理
	const data = reactive({
		// 工厂数据
		factorys: [{
				id: 1,
				name: '工厂1',
				description: '工厂1描述'
			},
			{
				id: 2,
				name: '工厂2',
				description: '工厂2描述'
			}
		],
		// 公司图片数据
		companyPictures: [{
				id: 1,
				src: company1,
				alt: '公司图片1'
			},
			{
				id: 2,
				src: company2,
				alt: '公司图片2'
			}
		],
		// 种植图片数据
		zhongZhiPictures: [{
				id: 1,
				src: zhongzhi1,
				alt: '种植图片1'
			},
			{
				id: 2,
				src: zhongzhi2,
				alt: '种植图片2'
			}
		],
		// 企业文化图片数据
		culturePictures: [{
				id: 1,
				src: culture1,
				alt: '企业文化图片1'
			},
			{
				id: 2,
				src: culture2,
				alt: '企业文化图片2'
			}
		],
		// 右上角图标数据
		topRightIcons: [{
				id: 1,
				src: companyHouse,
				alt: '邮箱'
			},
			{
				id: 2,
				src: companyAward,
				alt: '微信'
			},
			{
				id: 3,
				src: companyLocation,
				alt: '地球'
			}
		],
		// 资质图片数据
		ziZhiPictures: [{
				id: 1,
				src: zizhi1,
				alt: '种植图片1'
			},
			{
				id: 2,
				src: zizhi2,
				alt: '种植图片2'
			},
			{
				id: 3,
				src: zizhi3,
				alt: '种植图片3'
			},
			{
				id: 4,
				src: zizhi4,
				alt: '种植图片4'
			},
			{
				id: 5,
				src: zizhi5,
				alt: '种植图片5'
			},
			{
				id: 6,
				src: zizhi6,
				alt: '种植图片6'
			},
			{
				id: 7,
				src: zizhi7,
				alt: '种植图片7'
			}
		],
		// Tab标签数据
		tabs: [{
				title: '工厂介绍'
			},
			{
				title: '种植基地'
			},
			{
				title: '企业文化'
			}
		],
		// 当前激活的tab
		activeTab: 0,
		// 工厂介绍文字内容
		factoryContent: {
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
	})

	// 切换tab方法
	const switchTab = (index) => {
		data.activeTab = index
	}

	// 获取资质文字内容
	const getZizhiText = (index) => {
		const texts = [
			'高新技术企业',
			'食品生产许可证',
			'', // 第三张图片不显示文字
			'HACCP 企业证书',
			'HACCP 质量管理认证',
			'HACCP 食品安全认证',
			'ISO 质量体系认证'
		]
		return texts[index]
	}
</script>

<style lang="scss" scoped>
	.factory-container {
		padding: 0;
		min-height: 100vh;
		background-color: #f5f5f5;
		margin-top: 60px;
	}

	.factory-bg {
		height: 45vh;
		/* background-image 通过 :style 动态绑定 */
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		position: relative;
	}

	@media (min-width: 1200px) {
		.factory-bg {
			height: 55vh;
		}
	}

	@media (min-width: 1600px) {
		.factory-bg {
			height: 60vh;
		}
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

	@media (min-width: 1200px) {
		.factory-title {
			font-size: 1.6rem !important;
		}
		
		.factory-subtitle {
			font-size: 1rem !important;
			margin-top: 1rem;
		}
	}

	@media (min-width: 1600px) {
		.factory-title {
			font-size: 1.6rem !important;
		}
		
		.factory-subtitle {
			font-size: 1.1rem !important;
		}
	}

	.factory-image {
		max-width: calc(100% - 9rem);
		max-height: 100%;
		object-fit: contain;
		margin-top: 200px;
		transition: transform 0.6s ease;
		cursor: pointer;
	}

	@media (min-width: 1200px) {
		.factory-image {
			margin-top: 300px;
			max-width: calc(100% - 12rem);
		}
	}

	@media (min-width: 1600px) {
		.factory-image {
			margin-top: 340px;
			max-width: calc(100% - 15rem);
		}
	}

	.factory-image:hover {
		transform: scale(1.05) translateZ(0);
	}

	.factory-image:active {
		transform: scale(1.08) translateZ(0);
	}

	.factory-table {
		max-width: 1200px;
		margin: 130px auto;
		background-color: #fff;
	}

	@media (min-width: 1200px) {
		.factory-table {
			margin: 180px auto;
			width: 100vw;
			margin-left: calc(-50vw + 50%);
			margin-right: calc(-50vw + 50%);
			max-width: none;
			background-color: transparent;
		}
	}

	@media (min-width: 1600px) {
		.factory-table {
			margin: 200px auto;
			width: 100vw;
			margin-left: calc(-50vw + 50%);
			margin-right: calc(-50vw + 50%);
			max-width: none;
			background-color: transparent;
		}
	}

	.tab-container {
		display: flex;
		border-bottom: 1px solid #e0e0e0;
		margin-bottom: 2rem;
		flex-direction: row;
		justify-content: center
	}

	@media (min-width: 1200px) {
		.tab-container {
			margin-bottom: 3rem;
			padding: 0 2rem;
		}
	}

	@media (min-width: 1600px) {
		.tab-container {
			margin-bottom: 4rem;
			padding: 0 3rem;
		}
	}

	.tab-item {
		padding: 1rem 2rem;
		cursor: pointer;
		font-size: 1.1rem;
		color: #666;
		border-bottom: 3px solid transparent;
		transition: all 0.3s ease;
		position: relative;
	}

	@media (min-width: 1200px) {
		.tab-item {
			font-size: 1.4rem;
			padding: 1.5rem 3rem;
		}
	}

	@media (min-width: 1600px) {
		.tab-item {
			font-size: 1.5rem;
			padding: 2rem 4rem;
		}
	}

	.tab-item:hover {
		color: #72B84A;
	}

	.tab-item.active {
		color: #72B84A;
		font-weight: bold;
	}

	// 下划线样式
	.tab-item {
		position: relative;

		&::after {
			content: '';
			position: absolute;
			bottom: -3px;
			left: 50%;
			transform: translateX(-50%);
			width: 0;
			height: 3px;
			background-color: #ccc; // 默认浅灰色
			transition: all 0.3s ease;
		}

		&:hover::after {
			width: 100px;
			background-color: #ccc; // hover时保持浅灰色
		}

		&.active::after {
			width: 100px;
			background-color: #72B84A; // 选中时浅绿色
		}
	}

	.tab-content {
		min-height: 200px;
	}

	.content-item p {
		color: #666666;
		line-height: 1.6rem;
		font-size: 0.9rem;
		text-align: center;
		max-width: 800px;
		margin: 0 auto;
	}

	@media (min-width: 1200px) {
		.content-item p {
			font-size: 1.1rem;
			margin: 2rem auto;
			padding: 0 2rem;
			line-height: 2;
		}
	}

	@media (min-width: 1600px) {
		.content-item p {
			font-size: 1.1rem;
			margin: 3rem auto;
			padding: 0 3rem;
			line-height: 2;
		}
	}

	.content-bg-image {
		/* background-image 通过 :style 动态绑定 */
		background-repeat: no-repeat;
		background-size: contain;
		background-size: 100%;
		width: 100vw;
		height: 40rem;
		margin-top: -4rem;
		margin-left: calc(-50vw + 50%);
		margin-right: calc(-50vw + 50%);
		position: relative;
		transition: transform 0.6s ease;
		cursor: pointer;
	}

	@media (min-width: 1200px) {
		.content-bg-image {
			height: 45rem;
			margin-top: -2rem;
		}
	}

	@media (min-width: 1600px) {
		.content-bg-image {
			height: 50rem;
			margin-top: 0rem;
		}
	}

	.content-bg-image:hover {
		transform: scale(1.05) translateZ(0);
	}

	.content-bg-image:active {
		transform: scale(1.08) translateZ(0);
	}

	.home-footer {
		width: 100%;
		margin-top: 2rem;
	}

	.company-picture {
		display: flex;
		justify-content: center;
		gap: 20px;
		margin: 3rem 10px;
		flex-wrap: wrap;
		width: calc(100% - 20px);
	}

	@media (min-width: 1200px) {
		.company-picture {
			flex-wrap: nowrap;
			gap: 50px;
			justify-content: center;
			overflow-x: auto;
			margin: 3rem 4rem;
			width: calc(100% - 8rem);
			padding: 20px 0;
		}
	}

	@media (min-width: 1600px) {
		.company-picture {
			flex-wrap: nowrap;
			gap: 70px;
			justify-content: center;
			overflow-x: auto;
			margin: 3rem 4rem;
			width: calc(100% - 8rem);
			padding: 25px 0;
		}
	}

	.company-image-item {
		perspective: 1000px;
		transition: transform 0.3s ease;
	}

	.company-image {
		width: calc((100vw - 190px) / 2);
		height: 230px;
		object-fit: cover;
		border-radius: 10px;
		transition: all 0.3s ease;
		transform-style: preserve-3d;
	}

	@media (min-width: 1200px) {
		.company-image {
			width: 500px;
			height: 300px;
			flex-shrink: 0;
			background: transparent;
		}
	}

	@media (min-width: 1600px) {
		.company-image {
			width: 550px;
			height: 330px;
			flex-shrink: 0;
			background: transparent;
		}
	}

	.company-image-item:hover {
		transform: translateY(-10px) rotateX(5deg) rotateY(5deg);
	}

	@media (min-width: 1200px) {
		.company-image-item:hover {
			transform: translateY(-5px) rotateX(5deg) rotateY(5deg);
		}
	}

	@media (min-width: 1600px) {
		.company-image-item:hover {
			transform: translateY(-5px) rotateX(5deg) rotateY(5deg);
		}
	}

	.company-image-item:hover .company-image {
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
		transform: scale(1.05);
	}

	@media (min-width: 1200px) {
		.company-image-item:hover .company-image {
			box-shadow: none;
			transform: scale(1.05);
		}
	}

	@media (min-width: 1600px) {
		.company-image-item:hover .company-image {
			box-shadow: none;
			transform: scale(1.05);
		}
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
	}

	.icon-item:hover {
		transform: scale(1.2);
	}

	.icon-image {
		width: 100%;
		height: 100%;
		object-fit: contain;
		transition: transform 0.6s ease;
		cursor: pointer;
	}

	.icon-image:hover {
		transform: scale(1.05) translateZ(0);
	}

	.icon-image:active {
		transform: scale(1.08) translateZ(0);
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

	@media (min-width: 1200px) {
		.top-right-icons .icon-item {
			width: 30px;
			height: 30px;
		}
		
		.top-right-title {
			font-size: 1rem !important;
			line-height: 2rem !important;
			max-width: 550px !important;
		}
	}

	@media (min-width: 1600px) {
		.top-right-icons .icon-item {
			width: 35px;
			height: 35px;
		}
		
		.top-right-title {
			font-size: 1.1rem !important;
			line-height: 2.3rem !important;
			max-width: 650px !important;
		}
	}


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

	@media (min-width: 1200px) {
		.zizhi-view {
			height: 7rem;
			padding-top: 6.5rem;
		}
	}

	@media (min-width: 1600px) {
		.zizhi-view {
			height: 8rem;
			padding-top: 7.5rem;
		}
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

	@media (min-width: 1200px) {
		.zizhi-title {
			font-size: 1.5rem;
			margin: 0 0 0px 0;
		}
	}

	@media (min-width: 1600px) {
		.zizhi-title {
			font-size: 1.7rem;
			margin: 0 0 0px 0;
		}
	}

	.zizhi-subtitle {
		font-size: 1.1rem;
		color: #999;
		margin: 0;
	}

	@media (min-width: 1200px) {
		.zizhi-subtitle {
			margin-top: -5px;
		}
	}

	@media (min-width: 1600px) {
		.zizhi-subtitle {
			margin-top: -5px;
		}
	}

	.zizhi-picture {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-start;
		gap: 20px;
		padding:  0.6rem  3rem  0rem 7rem;
	    background-color: transparent;
	}

	@media (min-width: 1200px) {
		.zizhi-picture {
			display: grid;
			grid-template-columns: 1fr 1fr 1fr 1fr;
			grid-template-rows: auto auto;
			gap: 40px;
			row-gap: 20px;
			padding: 2rem 8rem;
			justify-content: center;
		}
		
		.zizhi-image-item:nth-child(1) {
			grid-column: 1;
			grid-row: 1;
			margin-top: 2rem;
		}
		
		.zizhi-image-item:nth-child(2) {
			grid-column: 2;
			grid-row: 1;
			margin-top: 2rem;
		}
		
		.zizhi-image-item:nth-child(3) {
			grid-column: 3;
			grid-row: 1;
		}
		
		.zizhi-image-item:nth-child(3) .zizhi-image {
			width: 41rem;
			height: 450px;
			object-fit: cover;
			margin-left: auto;
			margin-right: 0;
			margin-top: -12rem;
		}
		
		.zizhi-image-item:nth-child(4),
		.zizhi-image-item:nth-child(5),
		.zizhi-image-item:nth-child(6),
		.zizhi-image-item:nth-child(7) {
			grid-row: 2;
		}
		
		.zizhi-image-item:nth-child(4) {
			grid-column: 1;
		}
		
		.zizhi-image-item:nth-child(5) {
			grid-column: 2;
		}
		
		.zizhi-image-item:nth-child(6) {
			grid-column: 3;
		}
		
		.zizhi-image-item:nth-child(7) {
			grid-column: 4;
		}
	}

	@media (min-width: 1600px) {
		.zizhi-picture {
			display: grid;
			grid-template-columns: 1fr 1fr 1fr 1fr;
			grid-template-rows: auto auto;
			gap: 25px;
			row-gap: 80px;
			padding: 2rem 10rem;
			justify-content: center;
		}
		
		.zizhi-image-item:nth-child(1) {
			grid-column: 1;
			grid-row: 1;
			margin-top: 2rem;
		}
		
		.zizhi-image-item:nth-child(2) {
			grid-column: 2;
			grid-row: 1;
			margin-top: 2rem;
		}
		
		.zizhi-image-item:nth-child(3) {
			grid-column: 3;
			grid-row: 1;
		}
		
		.zizhi-image-item:nth-child(3) .zizhi-image {
			width: 41rem;
			height: 450px;
			object-fit: cover;
			margin-left: auto;
			margin-right: 0;
			margin-top: -12rem;
		}
		
		.zizhi-image-item:nth-child(4),
		.zizhi-image-item:nth-child(5),
		.zizhi-image-item:nth-child(6),
		.zizhi-image-item:nth-child(7) {
			grid-row: 2;
		}
		
		.zizhi-image-item:nth-child(4) {
			grid-column: 1;
		}
		
		.zizhi-image-item:nth-child(5) {
			grid-column: 2;
		}
		
		.zizhi-image-item:nth-child(6) {
			grid-column: 3;
		}
		
		.zizhi-image-item:nth-child(7) {
			grid-column: 4;
		}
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
	}

	.zizhi-image-item:nth-child(3) {
		width: 22rem
	}

	@media (min-width: 1200px) {
		.zizhi-image-item {
			width: 100%;
			max-width: 280px;
		}
		.zizhi-image-item:nth-child(3) {
			width: 100%;
			max-width: 140px;
		}
	}

	@media (min-width: 1600px) {
		.zizhi-image-item {
			width: 100%;
			max-width: 320px;
		}
		.zizhi-image-item:nth-child(3) {
			width: 100%;
			max-width: 160px;
		}
	}

	.zizhi-image-item:nth-child(7) {
		order: 8;
	}

	.zizhi-image-item:hover {
		transform: scale(1.05);
	}

	.zizhi-image {
		background-repeat: no-repeat;
		  background-size: contain;
		  background-size: 100%;
		  width: 13rem;
		  height: 10rem;
		  transition: transform 0.6s ease;
		  cursor: pointer;
	}

	@media (min-width: 1200px) {
		.zizhi-image {
			width: 100%;
			height: 10rem;
		}
	}

	@media (min-width: 1600px) {
		.zizhi-image {
			width: 100%;
			height: 12rem;
		}
	}

	.zizhi-image:hover {
		transform: scale(1.05) translateZ(0);
	}

	.zizhi-image:active {
		transform: scale(1.08) translateZ(0);
	}

	.zizhi-picture .zizhi-image-item .zizhi-text {
		text-align: center;
		font-size: 0.8rem;
		color: #333;
		margin: 0.5rem 0 0 0;
		line-height: 1.2;
		display: block;
	}

	@media (min-width: 1200px) {
		.zizhi-picture .zizhi-image-item .zizhi-text {
			font-size: 1.1rem;
			color: #666666;
			margin: 1.5rem 0 0 0;
		}
	}

	@media (min-width: 1600px) {
		.zizhi-picture .zizhi-image-item .zizhi-text {
			font-size: 1.2rem;
			color: #666666;
			margin: 1.8rem 0 0 0;
		}
	}

	// 手机端隐藏zizhi3图片
	@media (max-width: 720px) {
		.mobile-hidden {
			display: none !important;
		}
	}

	// 手机端适配
	@media (max-width: 720px) {
		.factory-container {
			overflow-x: hidden;
		}
		.home-footer {
			width: 100%;
			margin-top: 2rem;
		}

		.factory-bg {
			height: 37vh !important;
		}

		.factory-text {
			top: 35px;
		}

		.factory-image {
			width: 95% !important;
			height: 160px !important;
			object-fit: cover;
			margin-top: 5rem !important;
			margin-bottom: 0.5rem;
			border-radius: 15px;
			transition: transform 0.6s ease;
			cursor: pointer;
		}

		.factory-image:hover {
			transform: scale(1.05) translateZ(0);
		}

		.factory-image:active {
			transform: scale(1.08) translateZ(0);
		}

		.icon-item {
			width: 30px;
			height: 30px;
		}

		.icon-image {
			width: 100%;
			height: 100%;
			object-fit: contain;
		}

		.factory-title {
			font-size: 1.2rem;
		}

		.factory-subtitle {
			font-size: 0.7rem;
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
			// line-height: 1.6;
			// padding: 0 0.5rem;
			// text-align: justify;
			// word-break: keep-all;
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
			transition: transform 0.6s ease;
			cursor: pointer;
		}

		.content-bg-image:hover {
			transform: scale(1.05) translateZ(0);
		}

		.content-bg-image:active {
			transform: scale(1.08) translateZ(0);
		}

		.top-right-icons {
			top: 3rem;
			right: 2rem;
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
			background-color: transparent;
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
		}

		.zizhi-image-item:nth-child(3) {
			width: calc(50% - 25px) !important;
		}

		.zizhi-image {
			width: 100% !important;
			height: 8rem !important;
		}
	}

	@media (max-width: 480px) {
		.factory-bg {
			height: 25vh !important;
		}

		.factory-image {
			width: 95% !important;
			height: 160px !important;
			object-fit: cover;
			margin-top: 5.5rem !important;
			margin-bottom: 0.8rem;
			border-radius: 12px;
			transition: transform 0.6s ease;
			cursor: pointer;
		}

		.factory-image:hover {
			transform: scale(1.05) translateZ(0);
		}

		.factory-image:active {
			transform: scale(1.08) translateZ(0);
		}

		.factory-text {
			top: 20px;
		}

		.factory-title {
			font-size: 1.1rem;
		}

		.factory-table {
			margin: 1.2rem auto;
			padding: 1rem;
		}

		.icon-item {
			width: 25px;
			height: 25px;
		}

		.icon-image {
			width: 100%;
			height: 100%;
			object-fit: contain;
		}

		.tab-container {
			flex-direction: row;
			gap: 3px;
			justify-content: center;
			flex-wrap: wrap;
		}

		.tab-item {
			padding: 0.5rem 0.6rem;
			font-size: 0.9rem;
			text-align: center;
			min-width: 80px;
		}

		.content-item p {
			font-size: 0.8rem !important;
			text-align: center;
			// line-height: 1.6;
			// padding: 0 0.5rem;
			// text-align: justify;
			// word-break: keep-all;
		}

		.content-bg-image {
			height: 15rem;
			transition: transform 0.6s ease;
			cursor: pointer;
		}

		.content-bg-image:hover {
			transform: scale(1.05) translateZ(0);
		}

		.content-bg-image:active {
			transform: scale(1.08) translateZ(0);
		}

		.top-right-title {
			font-size: 0.7rem;
			line-height: 1.1rem !important;
			max-width: 350px;
		}

		.zizhi-view {
			width: 100vw;
			margin-left: calc(-50vw + 50%);
			background-color: transparent;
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
			margin-bottom: 15px;
		}

		.zizhi-image-item:nth-child(3) {
			width: 100% !important;
		}

		.zizhi-image {
			width: 100% !important;
			height: 7rem !important;
		}

		.home-footer {
			width: 100%;
			margin-top: 2rem;
		}
	}
</style>