<template>
    <div class="footer-container" :class="{ 'footer-relative': !isFixed }">
        <div class="footer-top">
            <!-- 第一部分：Logo区域 (10%) -->
            <div class="footer-section footer-logo-section">
                <img class="footer-logo" :src="footerLogo" alt="华大康成logo" />
            </div>
            
            <!-- 分割线1 -->
            <div class="footer-divider"></div>
            
            <!-- 第二部分：联系信息 (45%) -->
            <div class="footer-section footer-info-section">
                <div class="footer-left-info">
                    <div class="info-item">
                        <h3 class="info-title">联系</h3>
                    </div>
                    <div class="info-item">
                        <span class="info-label">服务热线:</span>
                        <span class="info-value" @click="callPhone">025-83218755</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">联系邮箱:</span>
                        <span class="info-value" @click="sendEmail">hdkc@heath-wall.com</span>
                    </div>
                    <div class="info-item address-item">
                        <span class="info-label">公司地址:</span>
                        <span class="info-value" @click="openMapNavigation">南京市鼓楼区中山北路28号江苏商厦1915 </span>
                    </div>
                </div>
            </div>
            
            <!-- 分割线2 -->
            <div class="footer-divider"></div>
            
            <!-- 第三部分：二维码 (45%) -->
            <div class="footer-section footer-links-section">
                <div class="qr-section">
                    <div class="qr-title">扫码关注</div>
                    <div class="qr-container">
                        <div class="qr-item" v-for="(qr, index) in qrCodes" :key="index">
                            <img 
                                :src="qr.image" 
                                :alt="qr.name" 
                                class="qr-image" 
                                @contextmenu="saveQRCode(qr.name, qr.image)"
                                @longpress="saveQRCode(qr.name, qr.image)"
                            />
                            <div class="qr-name">{{ qr.name }}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
		<div class="footer-bottom">
			<!-- 合作伙伴图片 -->
			<div class="partner-section">
				<div class="partner-images">
					<div 
						class="partner-item" 
						v-for="(partner, index) in partnerImages" 
						:key="index"
						@click="openPartnerWebsite(partner.url)"
					>
						<img :src="partner.image" :alt="partner.name" class="partner-image" />
					</div>
				</div>
			</div>
			
			<div class="footer-copyright">
				<div class="copyright-text">
					<span>© 2024 华大康成 版权所有</span>
					<span class="icp-info" @click="openIcpWebsite">
						<img :src="homeBeianIcon" alt="ICP备案图标" class="icp-icon" />
						苏ICP备2024119915号-2
					</span>
				</div>
			</div>
		</div>
    </div>
</template>

<script setup>
import { reactive, ref } from 'vue'

// 定义props
const props = defineProps({
    isFixed: {
        type: Boolean,
        default: true
    }
})
const data = reactive({
    menu: [
        {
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
            sub: [
                {
                    index: '4-1',
                    title: '企业动态1',
                },
                {
                    index: '4-2',
                    title: '企业动态2',
                }
            ]
        }
    ]
})
const activeIndex = ref('1')
const handleSelect = (key, keyPath) => {
    console.log(key, keyPath)
    activeIndex.value = key
}

// 导入图片
import emailIcon from '@/static/email.png'
import wechatIcon from '@/static/wechat.png'
import redbookIcon from '@/static/redbook.png'
import earthIcon from '@/static/earth.png'
import dcyyIcon from '@/static/dcyy.jpg'
import jshoubaoIcon from '@/static/jshoubao.jpg'
import dazhoujiyeIcon from '@/static/dazhoujiye.jpg'
import homeBeianIcon from '@/static/home-beian.png'
import footerLogo from '@/static/longLog.png'
import gongzhonghaoIcon from '@/static/gongzhonghao.png'
import appQrcodeIcon from '@/static/appQrcode.png'
import redbookQrIcon from '@/static/redbookQr.png'
import douyingIcon from '@/static/douying.png'
import weiboIcon from '@/static/weibo.png'

const footerIcons = ref([
    { src: emailIcon, alt: '邮箱图标' },
    { src: wechatIcon, alt: '微信图标' },
    { src: redbookIcon, alt: '小红书图标' },
    { src: earthIcon, alt: '地球图标' }
])
const bottomIcons = ref([
    { src: dcyyIcon, alt: '大城图标' },
    { src: jshoubaoIcon, alt: '金手宝图标' },
    { src: dazhoujiyeIcon, alt: '大洲基业图标' }
])

// 二维码数据
const qrCodes = ref([
    { image: gongzhonghaoIcon, name: '微信公众号' },
    { image: redbookQrIcon, name: '小红书' },
    { image: douyingIcon, name: '抖音' },
    { image: weiboIcon, name: '微博' },
    { image: appQrcodeIcon, name: 'APP下载' }
])

// 合作伙伴图片数据
const partnerImages = ref([
    { 
        image: dcyyIcon, 
        name: '大城医药', 
        url: 'http://61.132.73.60:99/' 
    },
    { 
        image: jshoubaoIcon, 
        name: '金手宝', 
        url: 'https://www.jisobo.com.cn/' 
    },
    { 
        image: dazhoujiyeIcon, 
        name: '大洲基业', 
        url: 'http://www.dazsec.com' 
    }
])

// 跳转到合作伙伴网站
const openPartnerWebsite = (url) => {
    window.open(url, '_blank')
}

// 拨打电话
const callPhone = () => {
    window.location.href = 'tel:025-83218755'
}

// 发送邮箱
const sendEmail = () => {
    window.location.href = 'mailto:hdkc@heath-wall.com'
}

// 点击ICP备案号跳转到备案官网
const openIcpWebsite = () => {
    window.open('https://beian.miit.gov.cn/', '_blank')
}

// 打开地图导航
const openMapNavigation = () => {
    const address = '南京市鼓楼区中山北路28号江苏商厦1915'
    const encodedAddress = encodeURIComponent(address)
    
    // 检测设备类型
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    
    if (isMobile) {
        // 移动端：优先使用高德地图，备选百度地图
        const amapUrl = `https://uri.amap.com/navigation?to=${encodedAddress}&mode=car&policy=1&src=myapp`
        const baiduUrl = `https://api.map.baidu.com/direction?destination=${encodedAddress}&mode=driving&src=myapp`
        
        // 尝试打开高德地图
        window.location.href = amapUrl
        
        // 如果高德地图无法打开，延迟打开百度地图
        setTimeout(() => {
            window.open(baiduUrl, '_blank')
        }, 1000)
    } else {
        // PC端：使用百度地图
        const baiduUrl = `https://map.baidu.com/?newmap=1&ie=utf-8&s=s%26wd%3D${encodedAddress}`
        window.open(baiduUrl, '_blank')
    }
}

// 保存二维码到手机
const saveQRCode = (name, imageSrc) => {
    // 创建临时链接下载图片
    const link = document.createElement('a')
    link.href = imageSrc
    link.download = `${name}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    // 显示保存提示
    alert(`已保存${name}二维码到手机`)
}
</script>

<style lang="scss" scoped>
.footer-container {
    width: 100%;
	min-height: 40vh;
    position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	z-index: 1000;
}

.footer-relative {
    position: relative !important;
    bottom: auto !important;
    left: auto !important;
    right: auto !important;
    z-index: auto !important;
}

.footer-top {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: 0;
    width: 100%;
    background-color: #ffffff;
    border-top-left-radius: 20px;
    border-top-right-radius: 20px;
    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
	padding-top: 2rem;
	padding-bottom: 2rem !important;
}

.footer-section {
    display: flex;
    flex-direction: column;
    position: relative;
    padding: 0 20px;
}

.footer-divider {
    width: 1px;
    background-color: lightgray;
    height: 200px;
    flex-shrink: 0;
    align-self: stretch;
}


/* 第一部分：Logo区域 (15%) */
.footer-logo-section {
    width: 11%;
    align-items: flex-start;
    justify-content: flex-start;
    min-height: 200px;
	margin-top: 1rem;
}

.footer-logo {
    width: 100px;
    height: auto;
    object-fit: contain;
    max-width: 100%;
    display: block;
}

/* 第二部分：联系信息 (55%) */
.footer-info-section {
    width: 30%;
    align-items: flex-start;
	margin: 1.5rem 0px 0px 0.5rem;
    flex-direction: row;
    gap: 0px;
}

.footer-left-info {
    display: flex;
    flex-direction: column;
    gap: 15px;
    width: 20rem;
}


.info-item {
    display: flex;
    flex-direction: row;
    gap: 5px;
    align-items: flex-start;
}

.info-title {
    font-size: 14px;
    font-weight: bold;
    color: #333;
    margin: 0;
}

.info-label {
    font-size: 13px;
    color: #666;
    font-weight: 500;
}

.info-value {
    font-size: 13px;
    color: #333;
    line-height: 1.4;
    font-weight: bold;
    cursor: pointer;
    transition: color 0.3s ease;
}

.info-value:hover {
    color: #007bff;
}

/* 第三部分：二维码 (30%) */
.footer-links-section {
    width: 40%;
    align-items: flex-start;
	margin-left: 1rem;
	margin-top: 1.5rem;
}


.qr-section {
    display: flex;
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
}

.qr-title {
    font-size: 14px;
    font-weight: bold;
    color: #333;
    margin: 0;
}

.qr-container {
    display: flex;
    flex-direction: row;
    gap: 12px;
    flex-wrap: wrap;
    width: 100%;
}

.qr-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
}

.qr-image {
    width: 80px;
    height: 80px;
    object-fit: contain;
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.qr-image:hover {
    transform: scale(1.1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.qr-name {
    font-size: 0.7rem;
    color: #666;
    text-align: center;
    line-height: 1.2;
    max-width: 60px;
	margin-top: 0.5rem;
}

.footer-bottom {
    position: relative;
    width: 100vw;
    background-color: #72B84A;
    padding: 30px 0;
    margin-top: 0;
}

/* 合作伙伴图片区域 */
.partner-section {
    width: 100%;
    display: flex;
    justify-content: center;
    margin-top: 20px;
    margin-bottom: 20px;
}

.partner-images {
    display: flex;
    gap: 30px;
    align-items: center;
}

.partner-item {
    cursor: pointer;
    transition: transform 0.3s ease, opacity 0.3s ease;
}

.partner-item:hover {
    transform: scale(1.1);
    opacity: 0.8;
}

.partner-image {
    height: 20px;
    width: auto;
    object-fit: contain;
}

.footer-copyright {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.copyright-text {
    text-align: center;
    color: #ffffff;
    font-size: 12px;
    line-height: 1.4;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
}

.copyright-text span {
    margin: 0;
}

.icp-info {
    display: flex;
    align-items: center;
    gap: 5px;
    cursor: pointer;
    transition: opacity 0.3s ease;
}

.icp-info:hover {
    opacity: 0.8;
}

.icp-icon {
    width: 15px;
    height: 15px;
    object-fit: contain;
}

/* PC端适配 */
@media (min-width: 1200px) {
    .footer-bottom {
        padding: 35px 0;
        width: 100vw;
    }
    
    .copyright-text {
        font-size: 14px;
        gap: 25px;
    }
    
    .icp-icon {
        width: 18px;
        height: 18px;
    }
}

@media (min-width: 1600px) {
    .footer-bottom {
        padding: 40px 0;
        width: 100vw;
    }
    
    .copyright-text {
        font-size: 16px;
        gap: 30px;
    }
    
    .icp-icon {
        width: 20px;
        height: 20px;
    }
}

.footer-icon {
    width: 20px;
    height: 20px;
    object-fit: contain;
    max-width: 100%;
    max-height: 100%;
}

.footer-copyright {
	width: 100%;
	display: flex;
	justify-content: center;
	align-items: center;
	padding: 10px 0 5px 0;
	margin-top: 10px;
}

.copyright-text {
	text-align: center;
	color: rgba(255, 255, 255, 0.8);
	font-size: 12px;
	line-height: 1.4;
	display: flex;
	justify-content: center;
	align-items: center;
	flex-wrap: nowrap;
}

.copyright-text span {
	margin: 0 10px;
}

.icp-info {
	display: flex;
	align-items: center;
	gap: 5px;
}

.icp-icon {
	width: 15px;
	height: 15px;
	object-fit: contain;
}

// 手机端适配
@media (max-width: 768px) {
	.footer-container {
		height: 20vh;
		border-top-left-radius: 20px;
		border-top-right-radius: 20px;
	}

	.footer-top {
		flex-direction: column;
		gap: 20px;
		margin-bottom: 100px !important;
	}

	.footer-section {
		width: 100% !important;
		padding: 0;
	}

	.footer-section:not(:last-child)::after {
		display: none;
	}

	.footer-logo-section {
	}

	.footer-logo {
		width: 60px;
	}

	.footer-left-info {
		width: 100%;
		gap: 12px;
	}

	.info-title {
		font-size: 16px;
	}

	.info-label,
	.info-value {
		font-size: 12px !important;
	}

	.qr-container {
		gap: 10px;
		justify-content: center;
		width: 100%;
	}

	.qr-image {
		width: 50px;
		height: 50px;
	}

	.qr-name {
		font-size: 9px;
		max-width: 50px;
	}

	.footer-bottom {
		padding: 25px 0;
		width: 100vw;
	}

	.copyright-text {
		font-size: 10px;
		flex-direction: column;
		gap: 5px;
	}

	.icp-icon {
		width: 12px;
		height: 12px;
	}

	.footer-bottom {
		position: relative;
		width: 100%;
		padding: 10px 0;
	}

	.copyright-text {
		font-size: 10px;
		flex-direction: column;
		gap: 5px;
	}

	.icp-icon {
		width: 12px;
		height: 12px;
	}

	.footer-bottom {
		position: relative;
		width: 100vw;
		margin-top: 0;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	.footer-bottomIcons {
		gap: 8px;
		margin-bottom: 10px;
	}

	.footer-bottom-icon {
		width: 80px;
		height: 12px;
	}

	.footer-copyright {
		padding: 5px 0;
		margin-top: 5px;
	}

	.copyright-text {
		font-size: 10px;
		flex-direction: row;
		gap: 5px;
		flex-wrap: wrap;
		justify-content: center;
		text-align: center;
	}

	.copyright-text span {
		margin: 0;
	}

	.icp-info {
		gap: 3px;
	}

	.icp-icon {
		width: 12px;
		height: 12px;
	}
}

@media (max-width: 1024px) {
	.footer-container {
		min-height: auto;
		width: 100vw;
		left: 0;
		right: 0;
		bottom: 0;
	}

	.footer-top {
		flex-direction: row !important;
		gap: 0 !important;
		width: 100% !important;
		margin: 0 !important;
		min-height: 120px;
	}

	.footer-section {
		width: auto;
		padding: 0 8px;
		margin: 0;
	}

	.footer-divider {
		display: none;
	}

	.footer-logo-section {
		width: 10%;
		align-items: center;
		justify-content: center;
		margin: 0;
	}

	.footer-logo {
		width: 25px;
		height: 25px;
		object-fit: contain;
	}

	.footer-info-section {
		width: 52%;
		margin: 40px 0 0 50px;
		flex-direction: column;
		gap: 10px;
	}

	.footer-left-info {
		width: 100%;
		align-items: flex-start;
		gap: 12px;
	}

	.info-item {
		flex-direction: row;
		gap: 3px;
		align-items: flex-start;
	}

	.info-title {
		font-size: 16px;
	}
	
	.info-label,
	.info-value {
		font-size: 12px;
	}
	
	.address-item {
		flex-direction: row;
		align-items: flex-start;
		max-width: 280px;
		gap: 3px;
	}
	
	.address-item .info-label {
		white-space: nowrap;
		flex-shrink: 0;
	}
	
	.address-item .info-value {
		line-height: 1.2;
		word-break: keep-all;
		flex: 1;
		font-size: 11px;
	}

	.footer-links-section {
		width: 100vw;
		margin: 20px 0 0 0;
		align-items: flex-start;
		margin-left: calc(-50vw + 50%);
	}

	.qr-section {
		align-items: flex-start;
		gap: 10px;
	}

	.qr-title {
		font-size: 12px;
	}

	.qr-container {
		gap: 5px;
		justify-content: flex-start;
		flex-wrap: nowrap;
		overflow-x: auto;
		width: 100%;
	}
	
	.qr-item {
		flex: 0 0 auto;
		display: flex;
		flex-direction: column;
		align-items: center;
		min-width: 60px;
	}
	
	.qr-item:first-child,
	.qr-item:nth-child(4) {
		margin-left: 0;
	}

	.qr-image {
		width: 50px;
		height: 50px;
	}

	.qr-name {
		font-size: 0.6rem;
		margin-top: 0.2rem;
		line-height: 1.2;
	}

	.footer-bottom {
		padding: 15px 0;
		width: 100vw;
	}

	.copyright-text {
		font-size: 10px;
		flex-direction: column;
		gap: 3px;
		text-align: center;
	}

	.icp-info {
		gap: 3px;
	}

	.icp-icon {
		width: 10px;
		height: 10px;
	}

	.qr-container {
		width: 100%;
	}

	.footer-info-section {
		margin: 40px 0 0 10px;
	}

	.address-item {
		max-width: 235px;
	}
}

@media (max-width: 768px) {
	.footer-container {
		min-height: auto;
		width: 100vw;
		left: 0;
		right: 0;
		bottom: 0;
	}

	.footer-top {
		flex-direction: row !important;
		flex-wrap: wrap !important;
		gap: 0 !important;
		width: 100% !important;
		margin: 0 !important;
		min-height: 150px;
		padding-top: 0rem;
	}

	.footer-section {
		width: auto;
		padding: 0 8px;
		margin: 0;
	}

	.footer-divider {
		display: none;
	}

	.footer-logo-section {
		width: 80px !important;
		align-items: flex-end;
		justify-content: center;
		margin: -30px 0 0 0;
		
	}

	.footer-logo {
		width: 80px !important;
		height: 80px !important;
		object-fit: contain;
	}

	.footer-info-section {
		flex: 1;
		margin: 40px 0 0 5px;
		flex-direction: column;
		gap: 15px;
	}

	.footer-left-info {
		width: 100%;
		align-items: flex-start;
		gap: 12px;
	}

	.info-item {
		flex-direction: row;
		gap: 3px;
		align-items: flex-start;
	}

	.info-title {
		font-size: 16px;
	}
	
	.info-label,
	.info-value {
		font-size: 13px;
	}
	
	.address-item {
		flex-direction: row;
		align-items: flex-start;
		max-width: 280px;
		gap: 3px;
	}
	
	.address-item .info-label {
		white-space: nowrap;
		flex-shrink: 0;
	}
	
	.address-item .info-value {
		line-height: 1.2;
		word-break: keep-all;
		flex: 1;
		font-size: 11px;
	}

	.footer-links-section {
		width: 100vw;
		margin: 0px 0 0 0;
		align-items: flex-start;
		margin-left: 2rem;
	}

	.qr-section {
		align-items: flex-start;
		gap: 10px;
	}

	.qr-title {
		font-size: 12px;
	}

	.qr-container {
		gap: 8px;
		justify-content: flex-start;
		flex-wrap: nowrap;
		overflow-x: auto;
		width: 100%;
	}
	

	.qr-image {
		width: 60px;
		height: 60px;
	}

	.qr-name {
		font-size: 0.6rem;
		margin-top: 0.2rem;
		line-height: 1.2;
	}

	.footer-bottom {
		padding: 15px 0;
		width: 100vw;
		margin-top: 0;
	}
	
	.partner-images {
		gap: 15px;
	}
	
	.partner-image {
		height: 15px;
	}

	.copyright-text {
		font-size: 10px;
		flex-direction: column;
		gap: 3px;
		text-align: center;
	}

	.icp-info {
		gap: 3px;
	}

	.icp-icon {
		width: 10px;
		height: 10px;
	}
}

@media (max-width: 480px) {
	.info-title {
		font-size: 18px;
	}
	
	.info-label,
	.info-value {
		font-size: 13px;
	}

	.qr-container {
		width: 100%;
	}
}

</style>
