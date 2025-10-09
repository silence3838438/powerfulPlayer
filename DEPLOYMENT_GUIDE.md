# 华大康成官网部署指南

## 🎉 部署成功！

您的网站已经成功部署并运行在：
- **本地访问地址**: http://localhost:8080
- **网络访问地址**: http://192.168.3.9:8080 (局域网内其他设备可访问)

## 📁 部署文件结构

```
dist/                    # 构建后的静态文件
├── index.html          # 主页面
├── assets/             # 静态资源
│   ├── css/           # 样式文件
│   ├── js/            # JavaScript文件
│   ├── images/        # 图片资源
│   └── videos/        # 视频资源
└── favicon.ico        # 网站图标
```

## 🚀 部署方法

### 方法一：使用Python HTTP服务器（当前使用）
```bash
# 构建项目
npm run build

# 启动服务器
cd dist
python3 -m http.server 8080
```

### 方法二：使用Node.js serve
```bash
# 安装serve
npm install -g serve

# 启动服务器
npx serve dist -p 8080
```

### 方法三：使用nginx（推荐生产环境）
```bash
# 安装nginx
brew install nginx

# 复制配置文件
sudo cp nginx.conf /usr/local/etc/nginx/sites-available/huadakangcheng

# 创建软链接
sudo ln -s /usr/local/etc/nginx/sites-available/huadakangcheng /usr/local/etc/nginx/sites-enabled/

# 启动nginx
sudo nginx -s reload
```

## 🔧 配置说明

### nginx配置特性
- ✅ **Gzip压缩**: 减少传输大小
- ✅ **静态资源缓存**: 提高加载速度
- ✅ **Vue Router支持**: 支持history模式
- ✅ **API代理**: 可代理后端API请求
- ✅ **安全头**: 添加安全相关HTTP头

### 环境配置
- **开发环境**: `npm run dev` (端口5173)
- **测试环境**: `npm run dev:test` (端口5176)
- **生产环境**: `npm run build` + 静态服务器

## 📱 访问测试

### 本地测试
1. 打开浏览器访问 http://localhost:8080
2. 测试各个页面功能
3. 检查响应式设计

### 移动端测试
1. 在手机浏览器中访问 http://192.168.3.9:8080
2. 测试触摸交互
3. 检查移动端适配

## 🔄 更新部署

### 重新部署
```bash
# 1. 停止当前服务器 (Ctrl+C)
# 2. 重新构建
npm run build

# 3. 重新启动
cd dist
python3 -m http.server 8080
```

### 使用部署脚本
```bash
# 运行自动部署脚本
./deploy.sh
```

## 🌐 生产环境部署

### 服务器要求
- **操作系统**: Linux/Windows/macOS
- **Web服务器**: nginx/Apache
- **Node.js**: 14+ (用于构建)
- **内存**: 至少512MB
- **磁盘**: 至少1GB

### 部署步骤
1. **上传文件**: 将dist目录上传到服务器
2. **配置nginx**: 使用提供的nginx.conf配置
3. **设置域名**: 配置DNS解析
4. **SSL证书**: 配置HTTPS（推荐）

### 性能优化
- ✅ **CDN加速**: 使用CDN分发静态资源
- ✅ **图片优化**: 压缩图片文件
- ✅ **代码分割**: 按需加载JavaScript
- ✅ **缓存策略**: 设置合理的缓存时间

## 🐛 故障排除

### 常见问题

1. **端口被占用**
   ```bash
   # 查看端口占用
   lsof -i :8080
   
   # 杀死进程
   kill -9 <PID>
   ```

2. **页面404错误**
   - 检查nginx配置中的try_files设置
   - 确保Vue Router使用history模式

3. **静态资源加载失败**
   - 检查文件路径是否正确
   - 确认nginx配置中的root路径

4. **API请求失败**
   - 检查API代理配置
   - 确认后端服务是否运行

### 日志查看
```bash
# nginx错误日志
sudo tail -f /var/log/nginx/error.log

# nginx访问日志
sudo tail -f /var/log/nginx/access.log
```

## 📊 监控和维护

### 性能监控
- 使用浏览器开发者工具检查加载时间
- 监控服务器资源使用情况
- 定期检查网站可用性

### 安全维护
- 定期更新依赖包
- 检查安全漏洞
- 备份重要数据

## 🎯 下一步

1. **域名配置**: 购买域名并配置DNS
2. **SSL证书**: 申请并配置HTTPS
3. **CDN加速**: 使用CDN提高访问速度
4. **监控系统**: 设置网站监控和告警
5. **备份策略**: 建立定期备份机制

---

**部署完成时间**: $(date)
**部署版本**: v1.0.0
**服务器状态**: ✅ 运行中
