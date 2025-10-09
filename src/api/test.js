/**
 * API测试文件
 * 用于测试各个模块的API功能
 */

import { 
  getBannerList, 
  getPeopleCategories, 
  getHealthyCategories,
  getProductList,
  getProductDetail,
  getFactoryInfo,
  getScienceVideos,
  getCompanyInfo,
  uploadFile,
  getSystemConfig
} from './index'

// 测试首页API
export const testHomeApi = async () => {
  console.log('开始测试首页API...')
  
  try {
    // 测试获取轮播图
    console.log('测试获取轮播图...')
    const banners = await getBannerList({ page: 1, size: 5 })
    console.log('轮播图数据:', banners)
    
    // 测试获取人群分类
    console.log('测试获取人群分类...')
    const peopleCategories = await getPeopleCategories()
    console.log('人群分类数据:', peopleCategories)
    
    // 测试获取健康分类
    console.log('测试获取健康分类...')
    const healthyCategories = await getHealthyCategories()
    console.log('健康分类数据:', healthyCategories)
    
    console.log('首页API测试完成!')
  } catch (error) {
    console.error('首页API测试失败:', error)
  }
}

// 测试产品API
export const testProductApi = async () => {
  console.log('开始测试产品API...')
  
  try {
    // 测试获取产品列表
    console.log('测试获取产品列表...')
    const products = await getProductList({ page: 1, size: 10 })
    console.log('产品列表数据:', products)
    
    // 测试获取产品详情
    console.log('测试获取产品详情...')
    const productDetail = await getProductDetail(1)
    console.log('产品详情数据:', productDetail)
    
    console.log('产品API测试完成!')
  } catch (error) {
    console.error('产品API测试失败:', error)
  }
}

// 测试工厂API
export const testFactoryApi = async () => {
  console.log('开始测试工厂API...')
  
  try {
    // 测试获取工厂信息
    console.log('测试获取工厂信息...')
    const factoryInfo = await getFactoryInfo()
    console.log('工厂信息数据:', factoryInfo)
    
    console.log('工厂API测试完成!')
  } catch (error) {
    console.error('工厂API测试失败:', error)
  }
}

// 测试科普API
export const testScienceApi = async () => {
  console.log('开始测试科普API...')
  
  try {
    // 测试获取科普视频
    console.log('测试获取科普视频...')
    const videos = await getScienceVideos({ page: 1, size: 10 })
    console.log('科普视频数据:', videos)
    
    console.log('科普API测试完成!')
  } catch (error) {
    console.error('科普API测试失败:', error)
  }
}

// 测试关于我们API
export const testAboutUsApi = async () => {
  console.log('开始测试关于我们API...')
  
  try {
    // 测试获取公司信息
    console.log('测试获取公司信息...')
    const companyInfo = await getCompanyInfo()
    console.log('公司信息数据:', companyInfo)
    
    console.log('关于我们API测试完成!')
  } catch (error) {
    console.error('关于我们API测试失败:', error)
  }
}

// 测试通用API
export const testCommonApi = async () => {
  console.log('开始测试通用API...')
  
  try {
    // 测试获取系统配置
    console.log('测试获取系统配置...')
    const config = await getSystemConfig('app_name')
    console.log('系统配置数据:', config)
    
    console.log('通用API测试完成!')
  } catch (error) {
    console.error('通用API测试失败:', error)
  }
}

// 运行所有测试
export const runAllTests = async () => {
  console.log('开始运行所有API测试...')
  
  await testHomeApi()
  await testProductApi()
  await testFactoryApi()
  await testScienceApi()
  await testAboutUsApi()
  await testCommonApi()
  
  console.log('所有API测试完成!')
}

// 在浏览器控制台中运行测试
if (typeof window !== 'undefined') {
  window.testApi = {
    testHomeApi,
    testProductApi,
    testFactoryApi,
    testScienceApi,
    testAboutUsApi,
    testCommonApi,
    runAllTests
  }
  console.log('API测试函数已挂载到 window.testApi')
}
