<template>
    <div class="footer-container" :class="{ 'footer-relative': !isFixed }">
        <div class="footer-top">
            <img class="footer-logo" src="@/static/footer-logo.png" alt="logo" />
            <div class="footer-icons">
                <img v-for="(icon, index) in footerIcons" :key="index" 
                     :src="icon.src" :alt="icon.alt" class="footer-icon" />
            </div>
        </div>
		<div class="footer-bottom">
			<div class="footer-bottomIcons">
				<img v-for="(icon, index) in bottomIcons" :key="index" 
					 :src="icon.src" :alt="icon.alt" class="footer-bottom-icon" />
			</div>
			<div class="footer-copyright">
				<div class="copyright-text">
					<span style="font-size:0.7rem;">© 2024 南京大成电子商务有限公司 版权所有</span>
					<span style="font-size:0.7rem;" class="icp-info">
						<img :src="homeBeianIcon" alt="ICP备案图标" class="icp-icon" />
						京ICP备2024000000号-1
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
</script>

<style lang="scss" scoped>
.footer-container {
    width: 100%;
	height: 30vh;
    position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	padding: 30px 45px;
	background-color:#72B84A;
	border-top-left-radius: 25px;
	border-top-right-radius:25px;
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
   justify-content: space-between;
   align-items: center;
}

.footer-icons {
    display: flex;
    flex-direction: row;
    gap: 10px;
	margin-right: 150px;
}

.footer-logo {
    width: 75px;
    height: auto;
    object-fit: contain;
    max-width: 100%;
}

.footer-icon {
    width: 20px;
    height: 20px;
    object-fit: contain;
    max-width: 100%;
    max-height: 100%;
}
.footer-bottom{
	position: absolute;
	bottom: 10px;
	width: 100vw;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
}
.footer-bottomIcons{
	display: flex;
	flex-direction: row;
	gap: 5px;
}
.footer-bottom-icon {
	width: 130px;
	height: 17px;
	object-fit: contain;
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
		padding: 20px 20px;
		border-top-left-radius: 20px;
		border-top-right-radius: 20px;
	}

	.footer-top {
		flex-direction: row;
		gap: 10px;
		align-items: center;
		justify-content: space-between;
	}

	.footer-icons {
		margin-right:3rem;
		gap: 15px;
	}

	.footer-logo {
		width: 60px;
		height: auto;
		object-fit: contain;
		max-width: 100%;
		margin:0.5rem 2rem
	}

	.footer-icon {
		width: 18px;
		height: 18px;
		object-fit: contain;
		max-width: 100%;
		max-height: 100%;
	}

	.footer-bottom {
		position: absolute;
		bottom: 10px;
		left: 0;
		right: 0;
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

@media (max-width: 480px) {
	.footer-container {
		height: 20vh;
		padding: 15px 15px;
		border-top-left-radius: 15px;
		border-top-right-radius: 15px;
	}

	.footer-top {
		gap: 10px;
	}

	.footer-icons {
		gap: 12px;
	}

	.footer-logo {
		width: 50px;
		height: auto;
		object-fit: contain;
		max-width: 100%;
	}

	.footer-icon {
		width: 16px;
		height: 16px;
		object-fit: contain;
		max-width: 100%;
		max-height: 100%;
	}

	.footer-bottom {
		position: absolute;
		bottom: 10px;
		left: 0;
		right: 0;
		width: 100vw;
		margin-top: 0;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	.footer-bottomIcons {
		gap: 6px;
		margin-bottom: 8px;
	}

	.footer-bottom-icon {
		width: 60px;
		height: 15px;
	}

	.footer-copyright {
		padding: 3px 0;
		margin-top: 3px;
	}

	.copyright-text {
		font-size: 9px;
		gap: 3px;
		text-align: center;
	}

	.icp-icon {
		width: 10px;
		height: 10px;
	}
}

</style>
