/**
 * 关于我们相关API
 */

import request from '../utils/request'

// 获取公司信息
export const getCompanyInfo = (params = {}) => {
  return request.get('/about/company-info', params)
}

// 获取公司历史
export const getCompanyHistory = (params = {}) => {
  return request.get('/about/history', params)
}

// 获取团队信息
export const getTeamInfo = (params = {}) => {
  return request.get('/about/team', params)
}

// 获取企业文化
export const getCompanyCulture = (params = {}) => {
  return request.get('/about/culture', params)
}

// 获取发展历程
export const getDevelopmentHistory = (params = {}) => {
  return request.get('/about/development', params)
}

// 获取荣誉资质
export const getHonors = (params = {}) => {
  return request.get('/about/honors', params)
}

// 获取合作伙伴
export const getPartners = (params = {}) => {
  return request.get('/about/partners', params)
}

// 获取联系我们信息
export const getContactInfo = (params = {}) => {
  return request.get('/about/contact', params)
}

// 提交反馈
export const submitFeedback = (data) => {
  return request.post('/about/feedback', data)
}

// 获取招聘信息
export const getJobList = (params = {}) => {
  return request.get('/about/jobs', params)
}

// 获取新闻动态
export const getNewsList = (params = {}) => {
  return request.get('/about/news', params)
}

// 获取新闻详情
export const getNewsDetail = (id) => {
  return request.get(`/about/news/${id}`)
}
