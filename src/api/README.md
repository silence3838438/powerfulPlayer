# API 模块使用说明

## 概述

本项目采用模块化的API设计，将网络请求按业务模块进行划分，提供统一的请求处理和错误处理机制。

## 目录结构

```
src/api/
├── index.js                 # 统一导出文件
├── utils/
│   ├── request.js          # 基础请求工具类
│   └── constants.js        # 常量配置
├── modules/
│   ├── home.js            # 首页相关API
│   ├── product.js         # 产品相关API
│   ├── factory.js         # 工厂相关API
│   ├── science.js         # 科普相关API
│   ├── aboutUs.js         # 关于我们相关API
│   └── common.js          # 通用API
├── examples/
│   └── usage-example.vue  # 使用示例
├── test.js                # 测试文件
└── README.md              # 说明文档
```

## 快速开始

### 1. 基础使用

```javascript
import { getBannerList, getProductList } from '@/api'

// 获取轮播图列表
const loadBanners = async () => {
  try {
    const banners = await getBannerList({ page: 1, size: 5 })
    console.log('轮播图数据:', banners)
  } catch (error) {
    console.error('获取轮播图失败:', error)
  }
}

// 获取产品列表
const loadProducts = async () => {
  try {
    const products = await getProductList({ page: 1, size: 10 })
    console.log('产品数据:', products)
  } catch (error) {
    console.error('获取产品失败:', error)
  }
}
```

### 2. 在Vue组件中使用

```vue
<template>
  <div>
    <div v-if="loading">加载中...</div>
    <div v-else-if="error">错误: {{ error }}</div>
    <div v-else>
      <div v-for="banner in banners" :key="banner.id">
        <img :src="banner.image" :alt="banner.title" />
        <h3>{{ banner.title }}</h3>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getBannerList } from '@/api'

const banners = ref([])
const loading = ref(false)
const error = ref('')

const loadData = async () => {
  loading.value = true
  try {
    banners.value = await getBannerList()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadData()
})
</script>
```

## API 模块说明

### 首页模块 (home.js)

- `getBannerList(params)` - 获取轮播图列表
- `getPeopleCategories(params)` - 获取人群分类列表
- `getHealthyCategories(params)` - 获取健康分类列表
- `getHomeStatistics(params)` - 获取首页统计数据
- `getHotRecommendations(params)` - 获取热门推荐
- `getLatestNews(params)` - 获取最新动态
- `submitContactForm(data)` - 提交联系表单
- `getCompanyIntro(params)` - 获取公司简介

### 产品模块 (product.js)

- `getProductList(params)` - 获取产品列表
- `getProductDetail(id)` - 获取产品详情
- `getProductCategories(params)` - 获取产品分类
- `getProductSpecs(productId)` - 获取产品规格
- `getProductImages(productId)` - 获取产品图片
- `getProductVideos(productId)` - 获取产品视频
- `getProductReviews(productId, params)` - 获取产品评价
- `submitProductReview(productId, data)` - 提交产品评价
- `getRelatedProducts(productId, params)` - 获取相关产品
- `searchProducts(params)` - 搜索产品
- `getProductTags(params)` - 获取产品标签

### 工厂模块 (factory.js)

- `getFactoryInfo(params)` - 获取工厂信息
- `getCompanyPictures(params)` - 获取公司图片
- `getPlantingPictures(params)` - 获取种植图片
- `getCulturePictures(params)` - 获取文化图片
- `getQualificationPictures(params)` - 获取资质图片
- `getFactoryContent(tabIndex)` - 获取工厂介绍内容
- `getFactoryStatistics(params)` - 获取工厂统计数据
- `getFactoryVideos(params)` - 获取工厂视频
- `getFactoryNews(params)` - 获取工厂新闻
- `getFactoryCertifications(params)` - 获取工厂认证信息

### 科普模块 (science.js)

- `getScienceVideos(params)` - 获取科普视频列表
- `getScienceVideoDetail(id)` - 获取科普视频详情
- `getScienceCategories(params)` - 获取科普分类
- `getSciencePictures(params)` - 获取科普图片
- `getScienceArticles(params)` - 获取科普文章
- `getScienceArticleDetail(id)` - 获取科普文章详情
- `getScienceTags(params)` - 获取科普标签
- `searchScienceContent(params)` - 搜索科普内容
- `getHotScience(params)` - 获取热门科普
- `getScienceStatistics(params)` - 获取科普统计
- `recordVideoPlay(videoId, data)` - 记录视频播放
- `getVideoComments(videoId, params)` - 获取视频评论
- `submitVideoComment(videoId, data)` - 提交视频评论

### 关于我们模块 (aboutUs.js)

- `getCompanyInfo(params)` - 获取公司信息
- `getCompanyHistory(params)` - 获取公司历史
- `getTeamInfo(params)` - 获取团队信息
- `getCompanyCulture(params)` - 获取企业文化
- `getDevelopmentHistory(params)` - 获取发展历程
- `getHonors(params)` - 获取荣誉资质
- `getPartners(params)` - 获取合作伙伴
- `getContactInfo(params)` - 获取联系我们信息
- `submitFeedback(data)` - 提交反馈
- `getJobList(params)` - 获取招聘信息
- `getNewsList(params)` - 获取新闻动态
- `getNewsDetail(id)` - 获取新闻详情

### 通用模块 (common.js)

- `uploadFile(file, data)` - 文件上传
- `getSystemConfig(key)` - 获取系统配置
- `getDictData(type)` - 获取字典数据
- `getRegionData(parentId)` - 获取地区数据
- `sendSmsCode(mobile, type)` - 发送验证码
- `verifySmsCode(mobile, code, type)` - 验证验证码
- `getWechatConfig(url)` - 获取微信配置
- `getQrCode(data)` - 获取二维码
- `getStatistics(params)` - 获取统计数据
- `recordVisit(data)` - 记录访问日志
- `getVersionInfo(params)` - 获取版本信息
- `checkUpdate(params)` - 检查更新

## 配置说明

### 环境变量

在 `.env` 文件中配置API基础路径：

```env
# 开发环境
VITE_API_BASE_URL=http://localhost:3000/api

# 生产环境
VITE_API_BASE_URL=https://api.example.com
```

### 请求配置

在 `src/api/utils/constants.js` 中可以修改以下配置：

- `REQUEST_TIMEOUT` - 请求超时时间（默认10秒）
- `UPLOAD_CONFIG` - 文件上传配置
- `PAGINATION` - 分页配置

## 错误处理

API请求会自动处理以下错误：

1. **网络错误** - 显示"网络连接失败"
2. **超时错误** - 显示"请求超时"
3. **HTTP状态码错误** - 根据状态码显示相应错误信息
4. **业务错误** - 显示后端返回的错误信息

## 测试

### 运行测试

在浏览器控制台中运行：

```javascript
// 测试所有API
window.testApi.runAllTests()

// 测试特定模块
window.testApi.testHomeApi()
window.testApi.testProductApi()
window.testApi.testFactoryApi()
window.testApi.testScienceApi()
window.testApi.testAboutUsApi()
window.testApi.testCommonApi()
```

### 查看使用示例

参考 `src/api/examples/usage-example.vue` 文件，了解如何在Vue组件中使用这些API。也可以访问 `/api-demo` 页面查看完整的API使用演示。

## 注意事项

1. 所有API都返回Promise，需要使用async/await或.then()处理
2. 请求失败时会自动显示错误提示，无需手动处理
3. 文件上传使用FormData格式
4. 分页参数统一使用page和size
5. 所有API都支持params参数传递查询条件

## 扩展

如需添加新的API模块：

1. 在 `src/api/modules/` 目录下创建新的模块文件
2. 在 `src/api/index.js` 中导出新模块
3. 在 `src/api/test.js` 中添加测试函数
4. 更新此README文档
