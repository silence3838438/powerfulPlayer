#!/bin/bash

# 华大康成官网部署脚本

echo "🚀 开始部署华大康成官网..."

# 1. 构建项目
echo "📦 构建项目..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ 构建失败"
    exit 1
fi

echo "✅ 构建成功"

# 2. 检查dist目录
if [ ! -d "dist" ]; then
    echo "❌ dist目录不存在"
    exit 1
fi

echo "📁 dist目录检查通过"

# 3. 启动服务器
echo "🌐 启动服务器..."

# 检查端口是否被占用
if lsof -Pi :8080 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  端口8080已被占用，尝试使用8081"
    PORT=8081
else
    PORT=8080
fi

echo "🔗 服务器启动在端口 $PORT"
echo "📱 访问地址: http://localhost:$PORT"

# 启动HTTP服务器
cd dist
python3 -m http.server $PORT

echo "🎉 部署完成！"
