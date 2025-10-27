/**
 * API统一管理
 */

import request from './utils/request'

// 导出工具类和常量
export { default as request } from './utils/request'
export * from './utils/constants'

// ============ 页面数据API ============

/**
 * 获取首页全部数据
 */
export const getHomePageData = (params = {}) => {
  return request.get('/api/home/page-data', params)
}

/**
 * 获取关于我们页面全部数据
 */
export const getAboutUsPageData = (params = {}) => {
  return request.get('/api/about/page-data', params)
}

/**
 * 获取产品页面全部数据
 */
export const getProductPageData = (params = {}) => {
  return request.get('/api/product/page-data', params)
}

/**
 * 获取工厂页面全部数据
 */
export const getFactoryPageData = (params = {}) => {
  return request.get('/api/factory/page-data', params)
}

/**
 * 获取大成科普页面全部数据
 */
export const getSciencePageData = (params = {}) => {
  return request.get('/api/science/page-data', params)
}
