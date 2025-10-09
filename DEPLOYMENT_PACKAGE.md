# 华大康成官网线上部署文件清单

## 📁 部署文件说明

### 必需文件
- `dist/` - 构建后的网站文件（约50MB）
- `nginx.production.conf` - 生产环境nginx配置
- `deploy-to-server.sh` - 服务器部署脚本
- `quick-deploy.sh` - 一键部署脚本

### 可选文件
- `ONLINE_DEPLOYMENT_GUIDE.md` - 详细部署指南
- `package.json` - 项目依赖信息
- `README.md` - 项目说明

## 🚀 快速部署命令

### 方法一：一键部署（推荐）
```bash
./quick-deploy.sh [服务器IP] [用户名] [域名]
```

示例：
```bash
./quick-deploy.sh 192.168.1.100 root huadakangcheng.com
```

### 方法二：完整部署
```bash
./deploy-to-server.sh [服务器IP] [用户名] [部署路径] [域名]
```

示例：
```bash
./deploy-to-server.sh 192.168.1.100 root /var/www/huadakangcheng huadakangcheng.com
```

## 📊 部署包大小

| 文件/目录 | 大小 | 说明 |
|---------|------|------|
| dist/ | ~50MB | 网站静态文件 |
| nginx.production.conf | 4KB | nginx配置 |
| deploy-to-server.sh | 3KB | 部署脚本 |
| quick-deploy.sh | 2KB | 快速部署脚本 |
| **总计** | **~50MB** | **完整部署包** |

## 🔧 服务器要求

### 最低配置
- **CPU**: 1核心
- **内存**: 1GB RAM
- **磁盘**: 5GB可用空间
- **网络**: 公网IP
- **系统**: Ubuntu 20.04+ / CentOS 7+

### 推荐配置
- **CPU**: 2核心
- **内存**: 2GB RAM
- **磁盘**: 20GB SSD
- **网络**: 100Mbps带宽
- **系统**: Ubuntu 22.04 LTS

## 🌐 部署后访问

### HTTP访问
- 主域名: `http://huadakangcheng.com`
- www子域名: `http://www.huadakangcheng.com`

### HTTPS访问（需要SSL证书）
- 主域名: `https://huadakangcheng.com`
- www子域名: `https://www.huadakangcheng.com`

## 📝 部署检查清单

### 部署前检查
- [ ] 服务器IP地址正确
- [ ] SSH连接正常
- [ ] 域名DNS已解析
- [ ] 本地构建成功

### 部署后检查
- [ ] 网站可以访问
- [ ] 静态资源加载正常
- [ ] Vue Router路由正常
- [ ] 移动端适配正常
- [ ] 页面加载速度正常

### SSL证书检查（如配置）
- [ ] HTTPS可以访问
- [ ] HTTP自动重定向到HTTPS
- [ ] SSL证书有效期正常
- [ ] 浏览器显示安全锁

## 🔄 更新部署

### 更新步骤
1. 修改代码
2. 本地测试
3. 构建生产版本: `npm run build:prod`
4. 执行部署脚本
5. 检查网站功能

### 回滚步骤
```bash
# 连接到服务器
ssh root@your-server-ip

# 查看备份
ls -la /var/www/huadakangcheng/backup/

# 回滚到上一个版本
sudo rm -rf /var/www/huadakangcheng/dist
sudo mv /var/www/huadakangcheng/backup/dist-YYYYMMDD-HHMMSS /var/www/huadakangcheng/dist
sudo systemctl reload nginx
```

## 📞 技术支持

### 常见问题
1. **部署失败**: 检查SSH连接和服务器权限
2. **网站无法访问**: 检查nginx状态和防火墙设置
3. **静态资源404**: 检查文件权限和nginx配置
4. **HTTPS问题**: 检查SSL证书配置

### 日志查看
```bash
# nginx访问日志
tail -f /var/log/nginx/huadakangcheng_access.log

# nginx错误日志
tail -f /var/log/nginx/huadakangcheng_error.log

# nginx状态
systemctl status nginx
```

---

**部署包创建时间**: $(date)  
**版本**: v1.0.0  
**状态**: ✅ 准备就绪
