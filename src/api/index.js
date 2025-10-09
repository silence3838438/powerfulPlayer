/**
 * API模块统一导出
 */

// 导出工具类
export { default as request } from './utils/request'
export * from './utils/constants'

// 导出各模块API
export * from './modules/home'
export * from './modules/product'
export * from './modules/factory'
export * from './modules/science'
export * from './modules/aboutUs'
export * from './modules/common'
