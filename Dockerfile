# =========================
# 阶段1：前端构建
# =========================
FROM node:20-alpine AS builder

# 1) 换 Alpine 镜像源（加速）
# 2) 安装 node-gyp 依赖（better-sqlite3 需要）
RUN sed -i 's/dl-cdn.alpinelinux.org/mirrors.aliyun.com/g' /etc/apk/repositories \
 && apk update \
 && apk add --no-cache python3 make g++

WORKDIR /app

# 先复制依赖文件，利用 Docker 缓存
COPY package*.json ./

# npm 源加速 + 安装依赖
RUN npm config set registry https://registry.npmmirror.com \
 && npm install

# 再复制项目源码
COPY . .

# 构建
RUN npm run build


# =========================
# 阶段2：生产运行（Nginx）
# =========================
FROM nginx:alpine

# 换 Alpine 源并安装时区数据
RUN sed -i 's/dl-cdn.alpinelinux.org/mirrors.aliyun.com/g' /etc/apk/repositories \
 && apk update \
 && apk add --no-cache tzdata

ENV TZ=Asia/Shanghai

# 复制构建产物（确认是 dist 目录）
COPY --from=builder /app/dist /usr/share/nginx/html

# 复制 nginx 配置
COPY nginx-https.conf /etc/nginx/conf.d/default.conf

# 可选：前端运行时读取的环境示例文件
COPY .env.example /usr/share/nginx/html/.env

EXPOSE 80 443

CMD ["nginx", "-g", "daemon off;"]
