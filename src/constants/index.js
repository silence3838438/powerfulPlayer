/**
 * 资源 URL 配置中心
 * 
 * 所有图片、视频资源的 URL 都通过这里统一管理
 * 如需修改资源地址，只需修改根目录下的 .env 文件即可
 * 
 * 使用示例：
 * - JavaScript 中: import { getImageUrl } from '@/constants'
 *                  const logoUrl = getImageUrl('logo.png')
 * 
 * - HTML 中: <link rel="icon" href="%VITE_IMAGE_BASE_URL%/website.png">
 * 
 * - CSS 中: 需要使用完整 URL 或通过 JavaScript 动态设置
 * 
 * 配置说明：
 * - 所有资源 URL 前缀都从环境变量 (.env 文件) 中读取
 * - 修改 CDN 地址时，只需修改 .env 文件中的配置即可
 */

// 资源 URL 前缀配置 - 从环境变量读取
export const RESOURCE_BASE_URL = {
  // 图片资源前缀
  IMAGE: import.meta.env.VITE_IMAGE_BASE_URL,
  // 视频资源前缀
  VIDEO: import.meta.env.VITE_VIDEO_BASE_URL,
  // 视频封面资源前缀
  VIDEO_COVER: import.meta.env.VITE_VIDEO_COVER_BASE_URL
}

// 获取图片 URL
export const getImageUrl = (filename) => {
  return `${RESOURCE_BASE_URL.IMAGE}/${filename}`
}

// 获取视频 URL
export const getVideoUrl = (filename) => {
  return `${RESOURCE_BASE_URL.VIDEO}/${filename}`
}

// 获取视频封面 URL
export const getVideoCoverUrl = (filename) => {
  return `${RESOURCE_BASE_URL.VIDEO_COVER}/${filename}`
}





