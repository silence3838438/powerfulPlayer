/**
 * 产品相关API
 */

import request from '../utils/request'

// 获取产品列表
export const getProductList = (params = {}) => {
  return request.get('/products', params)
}

// 获取产品详情
export const getProductDetail = (id) => {
  return request.get(`/products/${id}`)
}

// 获取产品分类
export const getProductCategories = (params = {}) => {
  return request.get('/products/categories', params)
}

// 获取产品规格
export const getProductSpecs = (productId) => {
  return request.get(`/products/${productId}/specs`)
}

// 获取产品图片
export const getProductImages = (productId) => {
  return request.get(`/products/${productId}/images`)
}

// 获取产品视频
export const getProductVideos = (productId) => {
  return request.get(`/products/${productId}/videos`)
}

// 获取产品评价
export const getProductReviews = (productId, params = {}) => {
  return request.get(`/products/${productId}/reviews`, params)
}

// 提交产品评价
export const submitProductReview = (productId, data) => {
  return request.post(`/products/${productId}/reviews`, data)
}

// 获取相关产品
export const getRelatedProducts = (productId, params = {}) => {
  return request.get(`/products/${productId}/related`, params)
}

// 搜索产品
export const searchProducts = (params = {}) => {
  return request.get('/products/search', params)
}

// 获取产品标签
export const getProductTags = (params = {}) => {
  return request.get('/products/tags', params)
}
