<template>
    <div class="footer-container" :class="{ 'footer-relative': !isFixed }">
        <div class="footer-top">
            <!-- 第一部分：Logo区域 (10%) -->
            <div class="footer-section footer-logo-section animate-on-scroll">
                <img class="footer-logo" :src="data.pageData.logo.image" :alt="data.pageData.logo.alt" />
            </div>
            
            <!-- 分割线1 -->
            <div class="footer-divider"></div>
            
            <!-- 第二部分：联系信息 (45%) -->
            <div class="footer-section footer-info-section animate-on-scroll">
                <div class="footer-left-info">
                    <div class="info-item">
                        <h3 class="info-title">{{ data.pageData.contactInfo.title }}</h3>
                    </div>
                    <div class="info-item">
                        <span class="info-label">服务热线:</span>
                        <span class="info-value" @click="callPhone">{{ data.pageData.contactInfo.phone }}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">联系邮箱:</span>
                        <span class="info-value" @click="sendEmail">{{ data.pageData.contactInfo.email }}</span>
                    </div>
                    <div class="info-item address-item">
                        <span class="info-label">公司地址:</span>
                        <span class="info-value" @click="openMapNavigation">{{ data.pageData.contactInfo.address }}</span>
                    </div>
                </div>
            </div>
            
            <!-- 分割线2 -->
            <div class="footer-divider"></div>
            
            <!-- 第三部分：二维码 (45%) -->
            <div class="footer-section footer-links-section animate-on-scroll">
                <div class="qr-section">
                    <div class="qr-title">扫码关注</div>
                    <div class="qr-container">
                        <div class="qr-item" v-for="(qr, index) in data.pageData.qrCodes" :key="index">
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
                    <!-- APP下载按钮 -->
                    <div class="app-download-section">
                        <div class="app-download-container">
                            <img 
                                :src="data.pageData.appDownload.androidIcon" 
                                alt="安卓下载" 
                                class="app-download-btn android-btn" 
                                @click="downloadAndroidApp"
                                @touchstart="downloadAndroidApp"
                            />
                            <img 
                                :src="data.pageData.appDownload.iosIcon" 
                                alt="苹果下载" 
                                class="app-download-btn ios-btn" 
                                @click="downloadIOSApp"
                                @touchstart="downloadIOSApp"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
		<div class="footer-bottom">
			<!-- 合作伙伴图片 -->
			<div class="partner-section animate-on-scroll">
				<div class="partner-images">
					<div 
						class="partner-item" 
						v-for="(partner, index) in data.pageData.partners" 
						:key="index"
						@click="openPartnerWebsite(partner.url)"
					>
						<img :src="partner.image" :alt="partner.name" class="partner-image" />
					</div>
				</div>
			</div>
			
			<div class="footer-copyright animate-on-scroll">
				<div class="copyright-text">
					<span>© {{ data.pageData.copyright.year }} {{ data.pageData.copyright.companyName }} 版权所有</span>
					<span class="icp-info" @click="openIcpWebsite">
						<img :src="data.pageData.copyright.beianIcon" alt="ICP备案图标" class="icp-icon" />
						{{ data.pageData.copyright.icpNumber }}
					</span>
				</div>
			</div>
		</div>
    </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { ElMessageBox } from 'element-plus'
import { getImageUrl } from '@/constants'

// 定义props
const props = defineProps({
    isFixed: {
        type: Boolean,
        default: true
    }
})

// ============ 数据管理 ============
const data = reactive({
    // 接口返回的页面数据（后端API返回此结构）
    pageData: {
        // Logo区域
        logo: {
            image: getImageUrl('longLog.png'),
            alt: '华大康成logo'
        },
        
        // 联系信息区域
        contactInfo: {
            title: '联系',
            phone: '025-83218755',
            email: 'dacheng@heath-wall.com',
            address: '南京市鼓楼区中山北路28号江苏商厦1915'
        },
        
        // 二维码数据
        qrCodes: [
            { image: getImageUrl('gongzhonghao.png'), name: '微信公众号' },
            { image: getImageUrl('redbookQr.png'), name: '小红书' },
            { image: getImageUrl('douying.png'), name: '抖音' },
            { image: getImageUrl('weibo.png'), name: '微博' }
        ],
        
        // APP下载按钮
        appDownload: {
            androidIcon: getImageUrl('androddw.png'),
            iosIcon: getImageUrl('appdw.png')
        },
        
        // 合作伙伴数据
        partners: [
            { 
                image: getImageUrl('dcyy.jpg'), 
                name: '大成医药', 
                url: 'http://61.132.73.60:99/' 
            },
            { 
                image: getImageUrl('jshoubao.jpg'), 
                name: '金手宝', 
                url: 'https://www.jisobo.com.cn/' 
            },
            { 
                image: getImageUrl('dazhoujiye.jpg'), 
                name: '大周基业', 
                url: 'https://www.dazsec.com' 
            }
        ],
        
        // 版权信息
        copyright: {
            beianIcon: getImageUrl('home-beian.png'),
            year: '2024',
            companyName: '华大康成',
            icpNumber: '苏ICP备2024119915号-2'
        }
    }
})

// ============ 交互方法 ============
/**
 * 拨打电话
 */
const callPhone = () => {
    window.location.href = `tel:${data.pageData.contactInfo.phone}`
}

/**
 * 发送邮箱
 */
const sendEmail = () => {
    window.location.href = `mailto:${data.pageData.contactInfo.email}`
}

/**
 * 点击ICP备案号跳转到备案官网
 */
const openIcpWebsite = () => {
    window.open('https://beian.miit.gov.cn/', '_blank')
}

/**
 * 打开地图导航
 * 根据设备类型选择合适的地图应用
 */
const openMapNavigation = () => {
    const address = data.pageData.contactInfo.address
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

/**
 * 跳转到合作伙伴网站
 * 如果是大成医药的URL，显示维护提示；否则正常跳转
 */
const openPartnerWebsite = (url) => {
    // 判断是否为大成医药的URL
    if (url === 'http://61.132.73.60:99/') {
        ElMessageBox.alert('官网维护中！', '提示', {
            confirmButtonText: '关闭',
            type: 'warning',
            center: true,
            customClass: 'custom-maintenance-alert'
        })
        return
    }
    // 其他合作伙伴正常跳转
    window.open(url, '_blank')
}

/**
 * 保存二维码到手机
 * 创建临时链接下载二维码图片
 */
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

/**
 * 检测安卓手机品牌并跳转到对应应用商店
 * 根据不同品牌手机跳转到对应的应用市场
 */
const downloadAndroidApp = () => {
    const userAgent = navigator.userAgent.toLowerCase()
	// 检测不同品牌 - 更全面的检测
    if (userAgent.includes('xiaomi') || userAgent.includes('mi ') || userAgent.includes('redmi') || userAgent.includes('poco') || userAgent.includes('miui') || userAgent.includes('redmi 13c') || userAgent.includes('redmi13c') || userAgent.includes('note 13') || userAgent.includes('note13') || userAgent.includes('redmi note')) {
        // 小米应用商店
        window.open('https://app.mi.com/details?id=com.zm.shop', '_blank')
    } else if (userAgent.includes('huawei') || userAgent.includes('honor')) {
        // 华为应用市场
        window.open('https://appgallery.huawei.com/app/C111819531', '_blank')
    }else {
       // 非安卓设备跳转到应用宝
       window.open('https://a.app.qq.com/o/simple.jsp?pkgname=com.zm.shop', '_blank')
    }
}

/**
 * 跳转到App Store下载iOS应用
 * 检测微信环境并提示用户，否则正常跳转App Store
 */
const downloadIOSApp = () => {
    // 检测是否在微信中
    const isWeChat = /MicroMessenger/i.test(navigator.userAgent)
    
    if (isWeChat) {
        // 在微信中，提示用户手动操作
        alert('检测到您在微信中，请点击右上角"..."选择"在Safari中打开"，然后重新点击下载按钮')
        return
    }
    // 不在微信中，正常跳转
    try {
        // 尝试使用itms-apps协议
        window.open('itms-apps://itunes.apple.com/app/id6657961130', '_blank')
        
        // 如果失败，延迟使用https
        setTimeout(() => {
            window.open('https://apps.apple.com/app/id6657961130', '_blank')
        }, 1000)
    } catch (error) {
        console.error('跳转失败:', error)
        window.open('https://apps.apple.com/app/id6657961130', '_blank')
    }
}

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
// 引入独立的 footer 样式文件
@use '@/assets/styles/footer.scss';
</style>

<style lang="scss">
// 引入 footer 全局样式（自定义对话框样式）
@use '@/assets/styles/footer-global.scss';
</style>
