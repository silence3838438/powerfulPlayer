/**
 * 工厂相关API
 */

import request from '../utils/request'

// 获取工厂信息
export const getFactoryInfo = (params = {}) => {
  return request.get('/factory/info', params)
}

// 获取公司图片
export const getCompanyPictures = (params = {}) => {
  return request.get('/factory/company-pictures', params)
}

// 获取种植图片
export const getPlantingPictures = (params = {}) => {
  return request.get('/factory/planting-pictures', params)
}

// 获取文化图片
export const getCulturePictures = (params = {}) => {
  return request.get('/factory/culture-pictures', params)
}

// 获取资质图片
export const getQualificationPictures = (params = {}) => {
  return request.get('/factory/qualification-pictures', params)
}

// 获取工厂介绍内容
export const getFactoryContent = (tabIndex) => {
  return request.get(`/factory/content/${tabIndex}`)
}

// 获取工厂统计数据
export const getFactoryStatistics = (params = {}) => {
  return request.get('/factory/statistics', params)
}

// 获取工厂视频
export const getFactoryVideos = (params = {}) => {
  return request.get('/factory/videos', params)
}

// 获取工厂新闻
export const getFactoryNews = (params = {}) => {
  return request.get('/factory/news', params)
}

// 获取工厂认证信息
export const getFactoryCertifications = (params = {}) => {
  return request.get('/factory/certifications', params)
}
