/**
 * 首页相关API
 */

import request from '../utils/request'

// 获取轮播图列表
export const getBannerList = (params = {}) => {
  return request.get('/banner/list', params)
}

// 获取人群分类列表
export const getPeopleCategories = (params = {}) => {
  return request.get('/categories/people', params)
}

// 获取健康分类列表
export const getHealthyCategories = (params = {}) => {
  return request.get('/categories/healthy', params)
}

// 获取首页统计数据
export const getHomeStatistics = (params = {}) => {
  return request.get('/home/statistics', params)
}

// 获取热门推荐
export const getHotRecommendations = (params = {}) => {
  return request.get('/home/recommendations', params)
}

// 获取最新动态
export const getLatestNews = (params = {}) => {
  return request.get('/home/news', params)
}

// 提交联系表单
export const submitContactForm = (data) => {
  return request.post('/home/contact', data)
}

// 获取公司简介
export const getCompanyIntro = (params = {}) => {
  return request.get('/home/company-intro', params)
}
