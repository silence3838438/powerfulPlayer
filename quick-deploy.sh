#!/bin/bash

# 华大康成官网一键部署脚本
# 简化版本，用于快速部署

echo "🚀 华大康成官网一键部署"
echo "================================"

# 检查参数
if [ $# -lt 1 ]; then
    echo "使用方法: $0 <服务器IP> [用户名] [域名]"
    echo "示例: $0 192.168.1.100 root huadakangcheng.com"
    exit 1
fi

SERVER_IP=$1
USERNAME=${2:-"root"}
DOMAIN=${3:-"huadakangcheng.com"}

echo "📋 部署信息:"
echo "  服务器: $SERVER_IP"
echo "  用户: $USERNAME"
echo "  域名: $DOMAIN"
echo ""

# 确认部署
read -p "确认开始部署? (y/N): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ 部署已取消"
    exit 1
fi

# 构建项目
echo "📦 构建生产版本..."
npm run build:prod

if [ $? -ne 0 ]; then
    echo "❌ 构建失败"
    exit 1
fi

echo "✅ 构建完成"

# 执行部署
echo "🚀 开始部署..."
./deploy-to-server.sh $SERVER_IP $USERNAME /var/www/huadakangcheng $DOMAIN

echo ""
echo "🎉 部署完成！"
echo "🌐 网站地址: http://$DOMAIN"
echo "🔒 HTTPS地址: https://$DOMAIN"
echo ""
echo "📝 后续步骤:"
echo "  1. 配置域名DNS解析到 $SERVER_IP"
echo "  2. 如需HTTPS，运行: ssh $USERNAME@$SERVER_IP 'certbot --nginx -d $DOMAIN'"
echo "  3. 检查防火墙设置，确保80和443端口开放"
