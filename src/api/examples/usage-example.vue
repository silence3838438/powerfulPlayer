<template>
  <div class="api-usage-example">
    <h2>API使用示例</h2>
    
    <!-- 首页数据展示 -->
    <div class="section">
      <h3>首页数据</h3>
      <button @click="loadHomeData">加载首页数据</button>
      <div v-if="homeData.banners">
        <h4>轮播图 ({{ homeData.banners.length }}张)</h4>
        <div class="banner-list">
          <div v-for="banner in homeData.banners" :key="banner.id" class="banner-item">
            <img :src="banner.image" :alt="banner.title" />
            <p>{{ banner.title }}</p>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 产品数据展示 -->
    <div class="section">
      <h3>产品数据</h3>
      <button @click="loadProductData">加载产品数据</button>
      <div v-if="productData.products">
        <h4>产品列表 ({{ productData.products.length }}个)</h4>
        <div class="product-list">
          <div v-for="product in productData.products" :key="product.id" class="product-item">
            <img :src="product.image" :alt="product.name" />
            <h5>{{ product.name }}</h5>
            <p>{{ product.description }}</p>
            <span class="price">¥{{ product.price }}</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 科普视频数据展示 -->
    <div class="section">
      <h3>科普视频</h3>
      <button @click="loadScienceData">加载科普数据</button>
      <div v-if="scienceData.videos">
        <h4>视频列表 ({{ scienceData.videos.length }}个)</h4>
        <div class="video-list">
          <div v-for="video in scienceData.videos" :key="video.id" class="video-item">
            <img :src="video.cover" :alt="video.title" />
            <h5>{{ video.title }}</h5>
            <p>{{ video.description }}</p>
            <span class="duration">{{ video.duration }}</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 加载状态 -->
    <div v-if="loading" class="loading">
      <p>加载中...</p>
    </div>
    
    <!-- 错误信息 -->
    <div v-if="error" class="error">
      <p>错误: {{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { 
  getBannerList, 
  getPeopleCategories, 
  getHealthyCategories,
  getProductList,
  getScienceVideos,
  getCompanyInfo
} from '../index'

// 响应式数据
const loading = ref(false)
const error = ref('')
const homeData = reactive({
  banners: [],
  peopleCategories: [],
  healthyCategories: []
})
const productData = reactive({
  products: []
})
const scienceData = reactive({
  videos: []
})

// 加载首页数据
const loadHomeData = async () => {
  loading.value = true
  error.value = ''
  
  try {
    // 并行请求多个API
    const [banners, peopleCategories, healthyCategories] = await Promise.all([
      getBannerList({ page: 1, size: 5 }),
      getPeopleCategories(),
      getHealthyCategories()
    ])
    
    homeData.banners = banners
    homeData.peopleCategories = peopleCategories
    homeData.healthyCategories = healthyCategories
    
    console.log('首页数据加载成功:', homeData)
  } catch (err) {
    error.value = err.message || '加载首页数据失败'
    console.error('加载首页数据失败:', err)
  } finally {
    loading.value = false
  }
}

// 加载产品数据
const loadProductData = async () => {
  loading.value = true
  error.value = ''
  
  try {
    const products = await getProductList({ page: 1, size: 10 })
    productData.products = products
    
    console.log('产品数据加载成功:', productData)
  } catch (err) {
    error.value = err.message || '加载产品数据失败'
    console.error('加载产品数据失败:', err)
  } finally {
    loading.value = false
  }
}

// 加载科普数据
const loadScienceData = async () => {
  loading.value = true
  error.value = ''
  
  try {
    const videos = await getScienceVideos({ page: 1, size: 10 })
    scienceData.videos = videos
    
    console.log('科普数据加载成功:', scienceData)
  } catch (err) {
    error.value = err.message || '加载科普数据失败'
    console.error('加载科普数据失败:', err)
  } finally {
    loading.value = false
  }
}

// 页面加载时自动加载数据
// loadHomeData()
</script>

<style scoped>
.api-usage-example {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.section {
  margin-bottom: 30px;
  padding: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}

.section h3 {
  margin-top: 0;
  color: #333;
}

.section button {
  background: #007bff;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 15px;
}

.section button:hover {
  background: #0056b3;
}

.banner-list,
.product-list,
.video-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 15px;
  margin-top: 15px;
}

.banner-item,
.product-item,
.video-item {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 10px;
  text-align: center;
}

.banner-item img,
.product-item img,
.video-item img {
  width: 100%;
  height: 120px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 10px;
}

.product-item h5,
.video-item h5 {
  margin: 10px 0 5px 0;
  font-size: 14px;
  color: #333;
}

.product-item p,
.video-item p {
  margin: 5px 0;
  font-size: 12px;
  color: #666;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.price {
  color: #e74c3c;
  font-weight: bold;
  font-size: 14px;
}

.duration {
  color: #666;
  font-size: 12px;
}

.loading {
  text-align: center;
  padding: 20px;
  color: #666;
}

.error {
  background: #f8d7da;
  color: #721c24;
  padding: 15px;
  border-radius: 4px;
  margin: 15px 0;
}
</style>
