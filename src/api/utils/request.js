/**
 * 网络请求工具类
 * 基于axios封装，提供统一的请求和响应处理
 */

import axios from 'axios'
import { ElMessage } from 'element-plus'
import { config, logger } from '@/config/env'

// 创建axios实例
const service = axios.create({
  baseURL: config.API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json;charset=UTF-8'
  }
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 添加token
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    // 添加时间戳防止缓存
    if (config.method === 'get') {
      config.params = {
        ...config.params,
        _t: Date.now()
      }
    }
    
    logger.debug('请求配置:', config)
    return config
  },
  error => {
    logger.error('请求错误:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    const { data, status } = response
    
    // 请求成功
    if (status === 200) {
      // 根据后端返回的数据结构处理
      if (data.code === 0 || data.code === 200) {
        return data.data || data
      } else {
        // 业务错误
        const message = data.message || data.msg || '请求失败'
        ElMessage.error(message)
        return Promise.reject(new Error(message))
      }
    } else {
      ElMessage.error('请求失败')
      return Promise.reject(new Error('请求失败'))
    }
  },
  error => {
    logger.error('响应错误:', error)
    
    let message = '网络错误'
    
    if (error.response) {
      const { status, data } = error.response
      
      switch (status) {
        case 401:
          message = '未授权，请重新登录'
          // 清除token并跳转到登录页
          localStorage.removeItem('token')
          // router.push('/login')
          break
        case 403:
          message = '拒绝访问'
          break
        case 404:
          message = '请求地址不存在'
          break
        case 500:
          message = '服务器内部错误'
          break
        default:
          message = data?.message || data?.msg || `请求失败(${status})`
      }
    } else if (error.code === 'ECONNABORTED') {
      message = '请求超时'
    } else if (error.message.includes('Network Error')) {
      message = '网络连接失败'
    }
    
    ElMessage.error(message)
    return Promise.reject(error)
  }
)

// 请求方法封装
const request = {
  get(url, params = {}, config = {}) {
    return service({
      method: 'get',
      url,
      params,
      ...config
    })
  },
  
  post(url, data = {}, config = {}) {
    return service({
      method: 'post',
      url,
      data,
      ...config
    })
  },
  
  put(url, data = {}, config = {}) {
    return service({
      method: 'put',
      url,
      data,
      ...config
    })
  },
  
  delete(url, params = {}, config = {}) {
    return service({
      method: 'delete',
      url,
      params,
      ...config
    })
  },
  
  upload(url, file, data = {}, config = {}) {
    const formData = new FormData()
    formData.append('file', file)
    
    // 添加其他数据
    Object.keys(data).forEach(key => {
      formData.append(key, data[key])
    })
    
    return service({
      method: 'post',
      url,
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      ...config
    })
  }
}

export default request
