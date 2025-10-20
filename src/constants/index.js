/**
 * 资源 URL 配置中心
 * 
 * 所有图片、视频资源的 URL 都通过这里统一管理
 * 如需修改资源地址，只需修改 RESOURCE_BASE_URL 中的配置即可
 * 
 * 使用示例：
 * - JavaScript 中: import { getImageUrl } from '@/constants'
 *                  const logoUrl = getImageUrl('logo.png')
 * 
 * - CSS 中: background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/bg.png')
 *          (注意：CSS 中无法使用 JS 函数，需要使用完整 URL)
 */

// 资源 URL 前缀配置
export const RESOURCE_BASE_URL = {
  // 图片资源前缀
  IMAGE: 'https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images',
  // 视频资源前缀
  VIDEO: 'https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_videos',
  // 视频封面资源前缀
  VIDEO_COVER: 'https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_video_covers'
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
