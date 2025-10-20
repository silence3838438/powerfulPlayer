# 资源 URL 配置说明

## 📁 配置文件位置
`src/constants/index.js`

## 🎯 功能说明
所有图片、视频资源的 URL 都通过统一配置管理，方便后期维护和更换资源地址。

## 📝 配置项

### 1. 基础 URL 配置
```javascript
export const RESOURCE_BASE_URL = {
  // 图片资源前缀
  IMAGE: 'https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images',
  // 视频资源前缀
  VIDEO: 'https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_videos',
  // 视频封面资源前缀
  VIDEO_COVER: 'https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_video_covers'
}
```

### 2. 辅助函数
```javascript
// 获取图片 URL
getImageUrl(filename)

// 获取视频 URL
getVideoUrl(filename)

// 获取视频封面 URL
getVideoCoverUrl(filename)
```

## 💡 使用方法

### 在 JavaScript 中使用

#### 1. 导入辅助函数
```javascript
import { getImageUrl, getVideoUrl, getVideoCoverUrl } from '@/constants'
```

#### 2. 使用辅助函数获取 URL
```javascript
// 图片
const logo = getImageUrl('logo.png')
// 结果: 'https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/logo.png'

// 视频
const video = getVideoUrl('intro.mp4')
// 结果: 'https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_videos/intro.mp4'

// 视频封面
const cover = getVideoCoverUrl('intro_cover.jpg')
// 结果: 'https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_video_covers/intro_cover.jpg'
```

### 在模板中使用

#### 1. 直接绑定到 :src
```vue
<template>
  <img :src="logoUrl" alt="logo" />
</template>

<script setup>
import { getImageUrl } from '@/constants'
const logoUrl = getImageUrl('logo.png')
</script>
```

#### 2. 使用 :style 绑定 background-image
```vue
<template>
  <div class="bg-container" :style="{ backgroundImage: `url(${bgImage})` }">
  </div>
</template>

<script setup>
import { getImageUrl } from '@/constants'
const bgImage = getImageUrl('background.jpg')
</script>
```

### 在 CSS 中使用

由于 CSS 无法调用 JavaScript 函数，如果需要在 CSS 中设置背景图，建议：

#### 方案1：使用 :style 动态绑定（推荐）
```vue
<template>
  <div class="my-element" :style="{ backgroundImage: `url(${myBg})` }"></div>
</template>

<script setup>
import { getImageUrl } from '@/constants'
const myBg = getImageUrl('my-bg.png')
</script>

<style>
.my-element {
  /* 不设置 background-image，通过 :style 动态绑定 */
  background-size: cover;
  background-position: center;
}
</style>
```

#### 方案2：直接使用完整 URL（不推荐）
```css
.my-element {
  background-image: url('https://dcyy-oss.oss-cn-hangzhou.aliyuncs.com/hdkc_images/my-bg.png');
}
```
⚠️ 注意：这种方式不便于统一维护，不推荐使用。

## 🔄 修改资源地址

如需更换 OSS 地址或资源前缀，只需修改 `src/constants/index.js` 中的配置：

```javascript
export const RESOURCE_BASE_URL = {
  IMAGE: '新的图片地址前缀',
  VIDEO: '新的视频地址前缀',
  VIDEO_COVER: '新的视频封面地址前缀'
}
```

保存后，所有使用了辅助函数的地方会自动更新！

## 📊 已优化的文件

### 页面文件
- ✅ `src/views/home.vue` - 14个图片资源
- ✅ `src/views/product.vue` - 11个图片和视频资源
- ✅ `src/views/factory.vue` - 22个图片资源
- ✅ `src/views/science.vue` - 32个图片、视频和封面资源
- ✅ `src/views/aboutUs.vue` - 2个图片资源

### 组件文件
- ✅ `src/components/header/index.vue` - 1个 logo 图片
- ✅ `src/components/footer/index.vue` - 16个图标图片
- ✅ `src/components/video-player/index.vue` - 6个控制按钮图片

## ⚠️ 注意事项

1. **JavaScript 中**：始终使用辅助函数 `getImageUrl()` 等
2. **CSS 中**：优先使用 `:style` 动态绑定
3. **修改配置后**：需要重启开发服务器才能生效
4. **文件命名**：保持资源文件名的一致性，便于管理

## 🎉 优势

1. **集中管理** - 所有资源 URL 在一处配置
2. **易于维护** - 更换地址只需修改一个文件
3. **代码简洁** - 使用函数替代冗长的完整 URL
4. **减少错误** - 统一的函数调用，避免拼写错误
5. **扩展性强** - 可轻松添加新的资源类型


