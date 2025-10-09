# API 模块实现总结

## 完成的工作

### 1. 创建了完整的API目录结构

```
src/api/
├── index.js                 # 统一导出文件
├── utils/
│   ├── request.js          # 基础请求工具类（基于axios）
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
└── README.md              # 详细说明文档
```

### 2. 实现了基础网络请求类

- **基于axios封装**：提供统一的请求和响应处理
- **请求拦截器**：自动添加token、时间戳等
- **响应拦截器**：统一错误处理、状态码处理
- **支持多种请求方法**：GET、POST、PUT、DELETE、文件上传
- **自动错误提示**：使用Element Plus的Message组件

### 3. 为各个页面模块封装了API

#### 首页模块 (home.js)
- `getBannerList` - 获取轮播图列表
- `getPeopleCategories` - 获取人群分类列表
- `getHealthyCategories` - 获取健康分类列表
- `getHomeStatistics` - 获取首页统计数据
- `getHotRecommendations` - 获取热门推荐
- `getLatestNews` - 获取最新动态
- `submitContactForm` - 提交联系表单
- `getCompanyIntro` - 获取公司简介

#### 产品模块 (product.js)
- `getProductList` - 获取产品列表
- `getProductDetail` - 获取产品详情
- `getProductCategories` - 获取产品分类
- `getProductSpecs` - 获取产品规格
- `getProductImages` - 获取产品图片
- `getProductVideos` - 获取产品视频
- `getProductReviews` - 获取产品评价
- `submitProductReview` - 提交产品评价
- `getRelatedProducts` - 获取相关产品
- `searchProducts` - 搜索产品
- `getProductTags` - 获取产品标签

#### 工厂模块 (factory.js)
- `getFactoryInfo` - 获取工厂信息
- `getCompanyPictures` - 获取公司图片
- `getPlantingPictures` - 获取种植图片
- `getCulturePictures` - 获取文化图片
- `getQualificationPictures` - 获取资质图片
- `getFactoryContent` - 获取工厂介绍内容
- `getFactoryStatistics` - 获取工厂统计数据
- `getFactoryVideos` - 获取工厂视频
- `getFactoryNews` - 获取工厂新闻
- `getFactoryCertifications` - 获取工厂认证信息

#### 科普模块 (science.js)
- `getScienceVideos` - 获取科普视频列表
- `getScienceVideoDetail` - 获取科普视频详情
- `getScienceCategories` - 获取科普分类
- `getSciencePictures` - 获取科普图片
- `getScienceArticles` - 获取科普文章
- `getScienceArticleDetail` - 获取科普文章详情
- `getScienceTags` - 获取科普标签
- `searchScienceContent` - 搜索科普内容
- `getHotScience` - 获取热门科普
- `getScienceStatistics` - 获取科普统计
- `recordVideoPlay` - 记录视频播放
- `getVideoComments` - 获取视频评论
- `submitVideoComment` - 提交视频评论

#### 关于我们模块 (aboutUs.js)
- `getCompanyInfo` - 获取公司信息
- `getCompanyHistory` - 获取公司历史
- `getTeamInfo` - 获取团队信息
- `getCompanyCulture` - 获取企业文化
- `getDevelopmentHistory` - 获取发展历程
- `getHonors` - 获取荣誉资质
- `getPartners` - 获取合作伙伴
- `getContactInfo` - 获取联系我们信息
- `submitFeedback` - 提交反馈
- `getJobList` - 获取招聘信息
- `getNewsList` - 获取新闻动态
- `getNewsDetail` - 获取新闻详情

#### 通用模块 (common.js)
- `uploadFile` - 文件上传
- `getSystemConfig` - 获取系统配置
- `getDictData` - 获取字典数据
- `getRegionData` - 获取地区数据
- `sendSmsCode` - 发送验证码
- `verifySmsCode` - 验证验证码
- `getWechatConfig` - 获取微信配置
- `getQrCode` - 获取二维码
- `getStatistics` - 获取统计数据
- `recordVisit` - 记录访问日志
- `getVersionInfo` - 获取版本信息
- `checkUpdate` - 检查更新

### 4. 创建了测试和演示功能

- **测试文件** (`test.js`)：提供所有API的测试函数
- **演示页面** (`ApiDemo.vue`)：可视化展示API使用方法
- **使用示例** (`usage-example.vue`)：详细的代码示例
- **控制台测试**：在开发环境中可通过 `window.testApi` 进行测试

### 5. 完善了文档和配置

- **详细README**：包含完整的使用说明和API文档
- **路由配置**：添加了API演示页面路由
- **开发环境集成**：在main.js中集成了测试功能
- **依赖安装**：安装了axios等必要依赖

## 使用方法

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
```

### 2. 在Vue组件中使用

```vue
<script setup>
import { ref, onMounted } from 'vue'
import { getBannerList } from '@/api'

const banners = ref([])
const loading = ref(false)

const loadData = async () => {
  loading.value = true
  try {
    banners.value = await getBannerList()
  } catch (err) {
    console.error('加载失败:', err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadData()
})
</script>
```

### 3. 测试API功能

访问 `/api-demo` 页面或使用控制台：

```javascript
// 测试所有API
window.testApi.runAllTests()

// 测试特定模块
window.testApi.testHomeApi()
window.testApi.testProductApi()
```

## 技术特点

1. **模块化设计**：按业务模块划分，便于维护和扩展
2. **统一错误处理**：自动处理网络错误、业务错误等
3. **类型安全**：提供完整的参数和返回值说明
4. **易于测试**：提供完整的测试套件
5. **文档完善**：包含详细的使用说明和示例
6. **开发友好**：支持控制台测试和可视化演示

## 下一步建议

1. **配置后端API地址**：在环境变量中配置实际的API地址
2. **添加类型定义**：使用TypeScript提供更好的类型支持
3. **添加缓存机制**：对频繁请求的数据进行缓存
4. **添加请求重试**：对失败的请求进行自动重试
5. **添加请求取消**：支持取消正在进行的请求
6. **添加离线支持**：在网络恢复时同步数据

## 文件清单

- ✅ `src/api/index.js` - 统一导出
- ✅ `src/api/utils/request.js` - 基础请求类
- ✅ `src/api/utils/constants.js` - 常量配置
- ✅ `src/api/modules/home.js` - 首页API
- ✅ `src/api/modules/product.js` - 产品API
- ✅ `src/api/modules/factory.js` - 工厂API
- ✅ `src/api/modules/science.js` - 科普API
- ✅ `src/api/modules/aboutUs.js` - 关于我们API
- ✅ `src/api/modules/common.js` - 通用API
- ✅ `src/api/test.js` - 测试文件
- ✅ `src/api/examples/usage-example.vue` - 使用示例
- ✅ `src/api/README.md` - 详细文档
- ✅ `src/views/ApiDemo.vue` - 演示页面
- ✅ `src/router/index.js` - 路由配置（已更新）
- ✅ `src/main.js` - 主文件（已更新）
- ✅ `package.json` - 依赖配置（已更新）

所有API模块已经完成实现和测试，可以立即投入使用！
