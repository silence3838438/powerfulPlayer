# 华大康成官网线上部署指南

## 🎯 部署概述

本指南将帮助您将华大康成官网部署到线上服务器，支持HTTP和HTTPS访问。

## 📋 部署前准备

### 1. 服务器要求
- **操作系统**: Ubuntu 20.04+ / CentOS 7+ / Debian 10+
- **内存**: 至少1GB RAM
- **磁盘**: 至少5GB可用空间
- **网络**: 公网IP地址
- **软件**: nginx, openssl

### 2. 域名准备
- 购买域名（如：huadakangcheng.com）
- 配置DNS解析到服务器IP
- 准备SSL证书（可选，推荐使用Let's Encrypt）

### 3. 本地环境
- Node.js 20.19.0+ 或 22.12.0+
- npm 或 yarn
- SSH客户端

## 🚀 快速部署

### 方法一：使用自动部署脚本（推荐）

1. **构建生产版本**
   ```bash
   npm run build:prod
   ```

2. **执行部署脚本**
   ```bash
   ./deploy-to-server.sh [服务器IP] [用户名] [部署路径] [域名]
   ```
   
   示例：
   ```bash
   ./deploy-to-server.sh 192.168.1.100 root /var/www/huadakangcheng huadakangcheng.com
   ```

3. **等待部署完成**
   脚本会自动：
   - 创建部署包
   - 上传到服务器
   - 配置nginx
   - 重启服务

### 方法二：手动部署

#### 步骤1：准备服务器环境

```bash
# 连接到服务器
ssh root@your-server-ip

# 更新系统
apt update && apt upgrade -y

# 安装nginx
apt install nginx -y

# 安装其他必要工具
apt install curl wget unzip -y

# 启动nginx
systemctl start nginx
systemctl enable nginx
```

#### 步骤2：上传网站文件

```bash
# 在本地创建部署包
tar -czf huadakangcheng-deploy.tar.gz dist/

# 上传到服务器
scp huadakangcheng-deploy.tar.gz root@your-server-ip:/tmp/

# 在服务器上解压
ssh root@your-server-ip
cd /tmp
tar -xzf huadakangcheng-deploy.tar.gz
sudo mkdir -p /var/www/huadakangcheng
sudo cp -r dist /var/www/huadakangcheng/
sudo chown -R www-data:www-data /var/www/huadakangcheng/dist
sudo chmod -R 755 /var/www/huadakangcheng/dist
```

#### 步骤3：配置nginx

```bash
# 复制nginx配置
sudo cp nginx.production.conf /etc/nginx/sites-available/huadakangcheng

# 创建软链接
sudo ln -s /etc/nginx/sites-available/huadakangcheng /etc/nginx/sites-enabled/

# 删除默认配置
sudo rm -f /etc/nginx/sites-enabled/default

# 测试配置
sudo nginx -t

# 重启nginx
sudo systemctl reload nginx
```

## 🔒 HTTPS配置

### 使用Let's Encrypt免费SSL证书

```bash
# 安装certbot
apt install certbot python3-certbot-nginx -y

# 获取SSL证书
certbot --nginx -d huadakangcheng.com -d www.huadakangcheng.com

# 设置自动续期
crontab -e
# 添加以下行：
0 12 * * * /usr/bin/certbot renew --quiet
```

### 手动配置SSL证书

1. **上传证书文件**
   ```bash
   # 上传证书文件到服务器
   scp your-cert.crt root@your-server-ip:/etc/ssl/certs/
   scp your-private.key root@your-server-ip:/etc/ssl/private/
   ```

2. **修改nginx配置**
   ```bash
   # 编辑nginx配置
   sudo nano /etc/nginx/sites-available/huadakangcheng
   
   # 取消注释HTTPS部分，并修改证书路径
   ```

3. **重启nginx**
   ```bash
   sudo nginx -t
   sudo systemctl reload nginx
   ```

## 🔧 配置说明

### nginx配置特性

- ✅ **Gzip压缩**: 减少传输大小，提高加载速度
- ✅ **静态资源缓存**: 图片、CSS、JS文件缓存1年
- ✅ **Vue Router支持**: 支持history模式，解决刷新404问题
- ✅ **API代理**: 可代理后端API请求
- ✅ **安全头**: 添加XSS保护、内容类型检查等安全头
- ✅ **HTTP重定向**: 自动重定向HTTP到HTTPS

### 缓存策略

| 文件类型 | 缓存时间 | 说明 |
|---------|---------|------|
| HTML | 不缓存 | 确保内容更新及时 |
| CSS/JS | 1年 | 文件名包含hash，可长期缓存 |
| 图片 | 1年 | 静态资源，可长期缓存 |
| 视频 | 1年 | 媒体文件，可长期缓存 |

## 📊 性能优化

### 1. 启用HTTP/2
nginx配置中已包含`http2`指令，支持HTTP/2协议。

### 2. 启用Brotli压缩（可选）
```bash
# 安装brotli模块
apt install nginx-module-brotli -y

# 在nginx配置中添加
load_module modules/ngx_http_brotli_filter_module.so;
load_module modules/ngx_http_brotli_static_module.so;

# 在server块中添加
brotli on;
brotli_comp_level 6;
brotli_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
```

### 3. CDN配置（可选）
可以将静态资源上传到CDN，修改nginx配置中的静态资源路径。

## 🔍 监控和维护

### 1. 日志监控
```bash
# 查看访问日志
tail -f /var/log/nginx/huadakangcheng_access.log

# 查看错误日志
tail -f /var/log/nginx/huadakangcheng_error.log
```

### 2. 性能监控
```bash
# 查看nginx状态
systemctl status nginx

# 查看服务器资源使用
htop
df -h
```

### 3. 定期备份
```bash
# 创建备份脚本
cat > /root/backup-website.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/var/backups/huadakangcheng"
DATE=$(date +%Y%m%d-%H%M%S)

mkdir -p $BACKUP_DIR
tar -czf $BACKUP_DIR/website-$DATE.tar.gz /var/www/huadakangcheng/dist

# 删除7天前的备份
find $BACKUP_DIR -name "website-*.tar.gz" -mtime +7 -delete
EOF

chmod +x /root/backup-website.sh

# 添加到定时任务
crontab -e
# 添加：0 2 * * * /root/backup-website.sh
```

## 🐛 故障排除

### 常见问题

1. **网站无法访问**
   ```bash
   # 检查nginx状态
   systemctl status nginx
   
   # 检查端口是否监听
   netstat -tlnp | grep :80
   netstat -tlnp | grep :443
   
   # 检查防火墙
   ufw status
   ```

2. **SSL证书问题**
   ```bash
   # 检查证书有效期
   openssl x509 -in /etc/ssl/certs/huadakangcheng.crt -text -noout | grep "Not After"
   
   # 测试SSL连接
   openssl s_client -connect huadakangcheng.com:443
   ```

3. **静态资源404**
   ```bash
   # 检查文件权限
   ls -la /var/www/huadakangcheng/dist/
   
   # 检查nginx配置
   nginx -t
   ```

4. **Vue Router刷新404**
   - 确保nginx配置中有`try_files $uri $uri/ /index.html;`
   - 检查nginx错误日志

### 性能问题

1. **加载速度慢**
   - 检查gzip是否启用
   - 检查静态资源缓存
   - 考虑使用CDN

2. **服务器负载高**
   - 检查访问日志
   - 优化nginx配置
   - 考虑增加服务器资源

## 🔄 更新部署

### 自动更新
```bash
# 使用部署脚本更新
./deploy-to-server.sh [服务器IP] [用户名] [部署路径] [域名]
```

### 手动更新
```bash
# 1. 本地构建
npm run build:prod

# 2. 上传新文件
scp -r dist/ root@your-server-ip:/tmp/

# 3. 在服务器上替换
ssh root@your-server-ip
sudo cp -r /tmp/dist /var/www/huadakangcheng/
sudo chown -R www-data:www-data /var/www/huadakangcheng/dist

# 4. 重启nginx
sudo systemctl reload nginx
```

## 📞 技术支持

如果在部署过程中遇到问题，请检查：

1. **服务器环境**: 确保nginx已正确安装和配置
2. **文件权限**: 确保www-data用户有读取权限
3. **网络连接**: 确保服务器可以访问外网
4. **域名解析**: 确保DNS已正确配置
5. **防火墙**: 确保80和443端口已开放

## 📝 部署检查清单

- [ ] 服务器环境准备完成
- [ ] 域名DNS解析配置
- [ ] SSL证书配置（如需要）
- [ ] nginx配置正确
- [ ] 网站文件上传完成
- [ ] 文件权限设置正确
- [ ] 防火墙端口开放
- [ ] 网站可以正常访问
- [ ] HTTPS重定向正常
- [ ] 静态资源加载正常
- [ ] Vue Router路由正常
- [ ] 备份策略配置

---

**部署完成时间**: $(date)  
**部署版本**: v1.0.0  
**服务器状态**: ✅ 运行中
