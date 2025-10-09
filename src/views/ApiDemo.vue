<template>
  <div class="api-demo">
    <div class="header">
      <h1>API 功能演示</h1>
      <p>这是一个演示页面，展示如何使用封装的API模块</p>
    </div>

    <div class="demo-section">
      <h2>测试控制台</h2>
      <div class="button-group">
        <el-button type="primary" @click="runAllTests">运行所有测试</el-button>
        <el-button @click="testHomeApi">测试首页API</el-button>
        <el-button @click="testProductApi">测试产品API</el-button>
        <el-button @click="testFactoryApi">测试工厂API</el-button>
        <el-button @click="testScienceApi">测试科普API</el-button>
        <el-button @click="testAboutUsApi">测试关于我们API</el-button>
        <el-button @click="testCommonApi">测试通用API</el-button>
      </div>
      <div class="test-result">
        <h3>测试结果：</h3>
        <div v-if="testResults.length === 0" class="no-results">
          点击上方按钮开始测试
        </div>
        <div v-else>
          <div v-for="(result, index) in testResults" :key="index" class="result-item">
            <div class="result-header">
              <span class="test-name">{{ result.name }}</span>
              <el-tag :type="result.success ? 'success' : 'danger'">
                {{ result.success ? '成功' : '失败' }}
              </el-tag>
            </div>
            <div v-if="result.message" class="result-message">
              {{ result.message }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h2>API 使用示例</h2>
      <div class="example-code">
        <h3>1. 基础使用</h3>
        <pre><code>import { getBannerList, getProductList } from '@/api'

// 获取轮播图列表
const loadBanners = async () => {
  try {
    const banners = await getBannerList({ page: 1, size: 5 })
    console.log('轮播图数据:', banners)
  } catch (error) {
    console.error('获取轮播图失败:', error)
  }
}</code></pre>

        <h3>2. 在Vue组件中使用</h3>
        <pre><code>&lt;script setup&gt;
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
&lt;/script&gt;</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h2>可用的API模块</h2>
      <div class="api-modules">
        <div class="module-card">
          <h3>首页模块 (home.js)</h3>
          <ul>
            <li>getBannerList - 获取轮播图列表</li>
            <li>getPeopleCategories - 获取人群分类</li>
            <li>getHealthyCategories - 获取健康分类</li>
            <li>getHomeStatistics - 获取统计数据</li>
          </ul>
        </div>
        
        <div class="module-card">
          <h3>产品模块 (product.js)</h3>
          <ul>
            <li>getProductList - 获取产品列表</li>
            <li>getProductDetail - 获取产品详情</li>
            <li>getProductCategories - 获取产品分类</li>
            <li>searchProducts - 搜索产品</li>
          </ul>
        </div>
        
        <div class="module-card">
          <h3>工厂模块 (factory.js)</h3>
          <ul>
            <li>getFactoryInfo - 获取工厂信息</li>
            <li>getCompanyPictures - 获取公司图片</li>
            <li>getFactoryStatistics - 获取统计数据</li>
          </ul>
        </div>
        
        <div class="module-card">
          <h3>科普模块 (science.js)</h3>
          <ul>
            <li>getScienceVideos - 获取科普视频</li>
            <li>getScienceCategories - 获取科普分类</li>
            <li>getScienceArticles - 获取科普文章</li>
          </ul>
        </div>
        
        <div class="module-card">
          <h3>关于我们模块 (aboutUs.js)</h3>
          <ul>
            <li>getCompanyInfo - 获取公司信息</li>
            <li>getTeamInfo - 获取团队信息</li>
            <li>getCompanyCulture - 获取企业文化</li>
          </ul>
        </div>
        
        <div class="module-card">
          <h3>通用模块 (common.js)</h3>
          <ul>
            <li>uploadFile - 文件上传</li>
            <li>getSystemConfig - 获取系统配置</li>
            <li>sendSmsCode - 发送验证码</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h2>注意事项</h2>
      <div class="notes">
        <ul>
          <li>所有API都返回Promise，需要使用async/await或.then()处理</li>
          <li>请求失败时会自动显示错误提示</li>
          <li>在开发环境中，可以在控制台使用 window.testApi 进行测试</li>
          <li>详细的API文档请查看 src/api/README.md</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElButton, ElTag, ElMessage } from 'element-plus'
import { 
  testHomeApi as apiTestHomeApi, 
  testProductApi as apiTestProductApi, 
  testFactoryApi as apiTestFactoryApi, 
  testScienceApi as apiTestScienceApi, 
  testAboutUsApi as apiTestAboutUsApi, 
  testCommonApi as apiTestCommonApi,
  runAllTests as apiRunAllTests
} from '@/api/test'

const testResults = ref([])

const addTestResult = (name, success, message = '') => {
  testResults.value.push({
    name,
    success,
    message,
    timestamp: new Date().toLocaleTimeString()
  })
}

const runAllTests = async () => {
  testResults.value = []
  ElMessage.info('开始运行所有测试...')
  
  try {
    await apiRunAllTests()
    addTestResult('所有测试', true, '所有API测试已完成，请查看控制台输出')
    ElMessage.success('所有测试完成！')
  } catch (error) {
    addTestResult('所有测试', false, error.message)
    ElMessage.error('测试失败：' + error.message)
  }
}

const testHomeApi = async () => {
  try {
    await apiTestHomeApi()
    addTestResult('首页API', true, '测试完成')
    ElMessage.success('首页API测试完成！')
  } catch (error) {
    addTestResult('首页API', false, error.message)
    ElMessage.error('首页API测试失败：' + error.message)
  }
}

const testProductApi = async () => {
  try {
    await apiTestProductApi()
    addTestResult('产品API', true, '测试完成')
    ElMessage.success('产品API测试完成！')
  } catch (error) {
    addTestResult('产品API', false, error.message)
    ElMessage.error('产品API测试失败：' + error.message)
  }
}

const testFactoryApi = async () => {
  try {
    await apiTestFactoryApi()
    addTestResult('工厂API', true, '测试完成')
    ElMessage.success('工厂API测试完成！')
  } catch (error) {
    addTestResult('工厂API', false, error.message)
    ElMessage.error('工厂API测试失败：' + error.message)
  }
}

const testScienceApi = async () => {
  try {
    await apiTestScienceApi()
    addTestResult('科普API', true, '测试完成')
    ElMessage.success('科普API测试完成！')
  } catch (error) {
    addTestResult('科普API', false, error.message)
    ElMessage.error('科普API测试失败：' + error.message)
  }
}

const testAboutUsApi = async () => {
  try {
    await apiTestAboutUsApi()
    addTestResult('关于我们API', true, '测试完成')
    ElMessage.success('关于我们API测试完成！')
  } catch (error) {
    addTestResult('关于我们API', false, error.message)
    ElMessage.error('关于我们API测试失败：' + error.message)
  }
}

const testCommonApi = async () => {
  try {
    await apiTestCommonApi()
    addTestResult('通用API', true, '测试完成')
    ElMessage.success('通用API测试完成！')
  } catch (error) {
    addTestResult('通用API', false, error.message)
    ElMessage.error('通用API测试失败：' + error.message)
  }
}
</script>

<style scoped>
.api-demo {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  text-align: center;
  margin-bottom: 40px;
}

.header h1 {
  color: #333;
  margin-bottom: 10px;
}

.header p {
  color: #666;
  font-size: 16px;
}

.demo-section {
  margin-bottom: 40px;
  padding: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: #fafafa;
}

.demo-section h2 {
  color: #333;
  margin-top: 0;
  margin-bottom: 20px;
}

.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.test-result {
  background: white;
  padding: 15px;
  border-radius: 4px;
  border: 1px solid #ddd;
}

.no-results {
  color: #999;
  font-style: italic;
}

.result-item {
  margin-bottom: 10px;
  padding: 10px;
  background: #f8f9fa;
  border-radius: 4px;
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
}

.test-name {
  font-weight: bold;
  color: #333;
}

.result-message {
  color: #666;
  font-size: 14px;
}

.example-code {
  background: white;
  padding: 15px;
  border-radius: 4px;
  border: 1px solid #ddd;
}

.example-code h3 {
  color: #333;
  margin-top: 20px;
  margin-bottom: 10px;
}

.example-code h3:first-child {
  margin-top: 0;
}

.example-code pre {
  background: #f8f9fa;
  padding: 15px;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0;
}

.example-code code {
  font-family: 'Courier New', monospace;
  font-size: 14px;
  line-height: 1.5;
}

.api-modules {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.module-card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #ddd;
}

.module-card h3 {
  color: #333;
  margin-top: 0;
  margin-bottom: 15px;
  font-size: 16px;
}

.module-card ul {
  margin: 0;
  padding-left: 20px;
}

.module-card li {
  margin-bottom: 5px;
  color: #666;
  font-size: 14px;
}

.notes {
  background: white;
  padding: 15px;
  border-radius: 4px;
  border: 1px solid #ddd;
}

.notes ul {
  margin: 0;
  padding-left: 20px;
}

.notes li {
  margin-bottom: 8px;
  color: #666;
  line-height: 1.5;
}
</style>
