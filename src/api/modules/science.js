/**
 * 科普相关API
 */

import request from '../utils/request'

// 获取科普视频列表
export const getScienceVideos = (params = {}) => {
  return request.get('/science/videos', params)
}

// 获取科普视频详情
export const getScienceVideoDetail = (id) => {
  return request.get(`/science/videos/${id}`)
}

// 获取科普分类
export const getScienceCategories = (params = {}) => {
  return request.get('/science/categories', params)
}

// 获取科普图片
export const getSciencePictures = (params = {}) => {
  return request.get('/science/pictures', params)
}

// 获取科普文章
export const getScienceArticles = (params = {}) => {
  return request.get('/science/articles', params)
}

// 获取科普文章详情
export const getScienceArticleDetail = (id) => {
  return request.get(`/science/articles/${id}`)
}

// 获取科普标签
export const getScienceTags = (params = {}) => {
  return request.get('/science/tags', params)
}

// 搜索科普内容
export const searchScienceContent = (params = {}) => {
  return request.get('/science/search', params)
}

// 获取热门科普
export const getHotScience = (params = {}) => {
  return request.get('/science/hot', params)
}

// 获取科普统计
export const getScienceStatistics = (params = {}) => {
  return request.get('/science/statistics', params)
}

// 记录视频播放
export const recordVideoPlay = (videoId, data = {}) => {
  return request.post(`/science/videos/${videoId}/play`, data)
}

// 获取视频评论
export const getVideoComments = (videoId, params = {}) => {
  return request.get(`/science/videos/${videoId}/comments`, params)
}

// 提交视频评论
export const submitVideoComment = (videoId, data) => {
  return request.post(`/science/videos/${videoId}/comments`, data)
}
