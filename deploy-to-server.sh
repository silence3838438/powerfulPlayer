#!/bin/bash

# 华大康成官网服务器部署脚本
# 使用方法: ./deploy-to-server.sh [服务器IP] [用户名] [部署路径]

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 默认参数
SERVER_IP=${1:-"your-server-ip"}
USERNAME=${2:-"root"}
DEPLOY_PATH=${3:-"/var/www/huadakangcheng"}
DOMAIN=${4:-"huadakangcheng.com"}

echo -e "${BLUE}🚀 开始部署华大康成官网到服务器...${NC}"
echo -e "${YELLOW}服务器: ${SERVER_IP}${NC}"
echo -e "${YELLOW}用户: ${USERNAME}${NC}"
echo -e "${YELLOW}部署路径: ${DEPLOY_PATH}${NC}"
echo -e "${YELLOW}域名: ${DOMAIN}${NC}"

# 检查必要文件
if [ ! -d "dist" ]; then
    echo -e "${RED}❌ dist目录不存在，请先运行 npm run build:prod${NC}"
    exit 1
fi

if [ ! -f "nginx.production.conf" ]; then
    echo -e "${RED}❌ nginx.production.conf 文件不存在${NC}"
    exit 1
fi

echo -e "${GREEN}✅ 文件检查通过${NC}"

# 创建部署包
echo -e "${BLUE}📦 创建部署包...${NC}"
tar -czf huadakangcheng-deploy.tar.gz dist/ nginx.production.conf deploy-to-server.sh

echo -e "${GREEN}✅ 部署包创建完成: huadakangcheng-deploy.tar.gz${NC}"

# 上传到服务器
echo -e "${BLUE}📤 上传文件到服务器...${NC}"
scp huadakangcheng-deploy.tar.gz ${USERNAME}@${SERVER_IP}:/tmp/

# 在服务器上执行部署
echo -e "${BLUE}🔧 在服务器上执行部署...${NC}"
ssh ${USERNAME}@${SERVER_IP} << EOF
set -e

echo "📁 创建部署目录..."
sudo mkdir -p ${DEPLOY_PATH}
sudo mkdir -p ${DEPLOY_PATH}/backup

echo "💾 备份现有文件..."
if [ -d "${DEPLOY_PATH}/dist" ]; then
    sudo mv ${DEPLOY_PATH}/dist ${DEPLOY_PATH}/backup/dist-\$(date +%Y%m%d-%H%M%S)
fi

echo "📦 解压部署包..."
cd /tmp
tar -xzf huadakangcheng-deploy.tar.gz

echo "🚀 部署新文件..."
sudo cp -r dist ${DEPLOY_PATH}/
sudo chown -R www-data:www-data ${DEPLOY_PATH}/dist
sudo chmod -R 755 ${DEPLOY_PATH}/dist

echo "⚙️ 配置nginx..."
sudo cp nginx.production.conf /etc/nginx/sites-available/huadakangcheng
sudo ln -sf /etc/nginx/sites-available/huadakangcheng /etc/nginx/sites-enabled/

echo "🔍 测试nginx配置..."
sudo nginx -t

echo "🔄 重启nginx..."
sudo systemctl reload nginx

echo "🧹 清理临时文件..."
rm -f /tmp/huadakangcheng-deploy.tar.gz

echo "✅ 部署完成！"
EOF

# 清理本地临时文件
rm -f huadakangcheng-deploy.tar.gz

echo -e "${GREEN}🎉 部署完成！${NC}"
echo -e "${YELLOW}🌐 网站地址: http://${DOMAIN}${NC}"
echo -e "${YELLOW}🔒 HTTPS地址: https://${DOMAIN}${NC}"
echo -e "${BLUE}📝 注意事项:${NC}"
echo -e "  1. 确保域名DNS已解析到服务器IP"
echo -e "  2. 如需HTTPS，请配置SSL证书"
echo -e "  3. 检查防火墙设置，确保80和443端口开放"
echo -e "  4. 定期备份网站文件"
