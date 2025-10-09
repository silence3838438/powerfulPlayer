/**
 * 环境配置管理
 */

// 环境配置
const envConfig = {
  development: {
    API_BASE_URL: 'http://localhost:3000/api',
    APP_TITLE: '华大康成官网-开发环境',
    DEBUG: true,
    LOG_LEVEL: 'debug'
  },
  test: {
    API_BASE_URL: 'https://test-api.huadakangcheng.com/api',
    APP_TITLE: '华大康成官网-测试环境',
    DEBUG: true,
    LOG_LEVEL: 'info'
  },
  production: {
    API_BASE_URL: 'https://api.huadakangcheng.com/api',
    APP_TITLE: '华大康成官网',
    DEBUG: false,
    LOG_LEVEL: 'error'
  }
}

// 获取当前环境
const getCurrentEnv = () => {
  // 优先使用环境变量
  if (import.meta.env.VITE_APP_ENV) {
    return import.meta.env.VITE_APP_ENV
  }
  
  // 根据模式判断
  if (import.meta.env.MODE === 'development') {
    return 'development'
  } else if (import.meta.env.MODE === 'production') {
    return 'production'
  }
  
  // 默认开发环境
  return 'development'
}

// 获取当前环境配置
const getCurrentConfig = () => {
  const env = getCurrentEnv()
  return {
    ...envConfig[env],
    // 环境变量覆盖
    API_BASE_URL: import.meta.env.VITE_API_BASE_URL || envConfig[env].API_BASE_URL,
    APP_TITLE: import.meta.env.VITE_APP_TITLE || envConfig[env].APP_TITLE,
    DEBUG: import.meta.env.VITE_DEBUG === 'true' || envConfig[env].DEBUG,
    LOG_LEVEL: import.meta.env.VITE_LOG_LEVEL || envConfig[env].LOG_LEVEL
  }
}

// 导出配置
export const config = getCurrentConfig()
export const currentEnv = getCurrentEnv()

// 环境判断工具函数
export const isDevelopment = () => currentEnv === 'development'
export const isTest = () => currentEnv === 'test'
export const isProduction = () => currentEnv === 'production'

// 日志工具
export const logger = {
  debug: (message, ...args) => {
    if (config.DEBUG && config.LOG_LEVEL === 'debug') {
      console.log(`[DEBUG] ${message}`, ...args)
    }
  },
  info: (message, ...args) => {
    if (config.LOG_LEVEL === 'info' || config.LOG_LEVEL === 'debug') {
      console.info(`[INFO] ${message}`, ...args)
    }
  },
  warn: (message, ...args) => {
    console.warn(`[WARN] ${message}`, ...args)
  },
  error: (message, ...args) => {
    console.error(`[ERROR] ${message}`, ...args)
  }
}

// 打印当前配置
logger.info('当前环境:', currentEnv)
logger.info('API地址:', config.API_BASE_URL)
logger.info('应用标题:', config.APP_TITLE)
