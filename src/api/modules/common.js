/**
 * 通用API
 */

import request from '../utils/request'

// 文件上传
export const uploadFile = (file, data = {}) => {
  return request.upload('/common/upload', file, data)
}

// 获取系统配置
export const getSystemConfig = (key) => {
  return request.get('/common/config', { key })
}

// 获取字典数据
export const getDictData = (type) => {
  return request.get('/common/dict', { type })
}

// 获取地区数据
export const getRegionData = (parentId = 0) => {
  return request.get('/common/regions', { parentId })
}

// 发送验证码
export const sendSmsCode = (mobile, type = 'login') => {
  return request.post('/common/sms/send', { mobile, type })
}

// 验证验证码
export const verifySmsCode = (mobile, code, type = 'login') => {
  return request.post('/common/sms/verify', { mobile, code, type })
}

// 获取微信配置
export const getWechatConfig = (url) => {
  return request.get('/common/wechat/config', { url })
}

// 获取二维码
export const getQrCode = (data) => {
  return request.post('/common/qrcode', data)
}

// 获取统计数据
export const getStatistics = (params = {}) => {
  return request.get('/common/statistics', params)
}

// 记录访问日志
export const recordVisit = (data) => {
  return request.post('/common/visit', data)
}

// 获取版本信息
export const getVersionInfo = (params = {}) => {
  return request.get('/common/version', params)
}

// 检查更新
export const checkUpdate = (params = {}) => {
  return request.get('/common/update/check', params)
}
