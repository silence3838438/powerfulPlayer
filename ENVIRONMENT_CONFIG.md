# 环境配置说明

## 概述

本项目支持多环境配置，可以轻松切换开发环境、测试环境和生产环境的API地址和其他配置。

## 环境类型

### 1. 开发环境 (development)
- **API地址**: `http://localhost:3000/api`
- **用途**: 本地开发调试
- **特点**: 开启详细日志，支持热重载

### 2. 测试环境 (test)
- **API地址**: `https://test-api.huadakangcheng.com/api`
- **用途**: 测试功能验证
- **特点**: 模拟生产环境，用于功能测试

### 3. 生产环境 (production)
- **API地址**: `https://api.huadakangcheng.com/api`
- **用途**: 正式发布
- **特点**: 优化性能，关闭调试日志

## 使用方法

### 方法一：使用npm脚本（推荐）

```bash
# 开发环境
npm run dev

# 测试环境
npm run dev:test

# 生产环境
npm run dev:prod

# 构建不同环境
npm run build        # 默认构建
npm run build:test   # 测试环境构建
npm run build:prod   # 生产环境构建
```

### 方法二：使用环境变量

在项目根目录创建环境变量文件：

#### .env.development
```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_TITLE=华大康成官网-开发环境
VITE_APP_ENV=development
VITE_DEBUG=true
VITE_LOG_LEVEL=debug
```

#### .env.test
```env
VITE_API_BASE_URL=https://test-api.huadakangcheng.com/api
VITE_APP_TITLE=华大康成官网-测试环境
VITE_APP_ENV=test
VITE_DEBUG=true
VITE_LOG_LEVEL=info
```

#### .env.production
```env
VITE_API_BASE_URL=https://api.huadakangcheng.com/api
VITE_APP_TITLE=华大康成官网
VITE_APP_ENV=production
VITE_DEBUG=false
VITE_LOG_LEVEL=error
```

### 方法三：使用环境切换器

在开发环境中，页面右上角会显示环境切换器，可以：
- 查看当前环境状态
- 切换不同环境配置
- 实时预览API地址

## 配置说明

### 环境配置文件位置
- 主配置: `src/config/env.js`
- 请求配置: `src/api/utils/request.js`

### 可配置项

| 配置项 | 说明 | 默认值 |
|--------|------|--------|
| API_BASE_URL | API基础地址 | 根据环境自动设置 |
| APP_TITLE | 应用标题 | 根据环境自动设置 |
| DEBUG | 是否开启调试 | 开发环境true，其他false |
| LOG_LEVEL | 日志级别 | debug/info/warn/error |

### 自定义环境

如需添加新的环境，在 `src/config/env.js` 中添加：

```javascript
const envConfig = {
  // 现有环境...
  staging: {
    API_BASE_URL: 'https://staging-api.huadakangcheng.com/api',
    APP_TITLE: '华大康成官网-预发布环境',
    DEBUG: true,
    LOG_LEVEL: 'info'
  }
}
```

## 部署说明

### 开发环境部署
```bash
npm run dev
# 访问 http://localhost:5173
```

### 测试环境部署
```bash
npm run build:test
# 将dist目录部署到测试服务器
```

### 生产环境部署
```bash
npm run build:prod
# 将dist目录部署到生产服务器
```

## 注意事项

1. **环境变量优先级**: 环境变量文件 > 代码配置 > 默认配置
2. **安全性**: 生产环境不要暴露敏感信息
3. **缓存**: 切换环境后建议清除浏览器缓存
4. **API地址**: 确保各环境的API地址可访问

## 故障排除

### 常见问题

1. **API请求失败**
   - 检查当前环境配置
   - 确认API地址是否正确
   - 检查网络连接

2. **环境切换不生效**
   - 清除浏览器缓存
   - 重新启动开发服务器
   - 检查环境变量文件

3. **构建失败**
   - 检查环境变量配置
   - 确认所有依赖已安装
   - 查看构建日志

### 调试技巧

1. **查看当前配置**
   ```javascript
   import { config, currentEnv } from '@/config/env'
   console.log('当前环境:', currentEnv)
   console.log('API地址:', config.API_BASE_URL)
   ```

2. **使用日志工具**
   ```javascript
   import { logger } from '@/config/env'
   logger.debug('调试信息')
   logger.info('普通信息')
   logger.error('错误信息')
   ```

3. **环境切换器**
   - 在开发环境页面右上角点击环境指示器
   - 可以实时查看和切换环境配置
