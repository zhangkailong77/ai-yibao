# 阶段1：构建阶段
FROM node:20-alpine AS builder

# 设置工作目录
WORKDIR /app

# 复制 package.json。使用通配符 package*.json 
# 这样即使没有 package-lock.json 这一步也不会报错
COPY package*.json ./

# 安装依赖（改用 npm install，兼容性更好）
RUN npm install

# 复制所有源代码
COPY . .

# 构建应用（生成 dist 文件夹）
RUN npm run build

# 阶段2：生产阶段
FROM nginx:alpine

# 安装 tzdata 用于时区设置
RUN apk add --no-cache tzdata

# 设置时区为上海
ENV TZ=Asia/Shanghai

# 从构建阶段复制打包后的文件到 nginx 目录
# 注意：请确认你的项目构建后生成的文件夹确实叫 dist
COPY --from=builder /app/dist /usr/share/nginx/html

# 复制自定义 nginx 配置（使用HTTPS配置）
COPY nginx-https.conf /etc/nginx/conf.d/default.conf

# 复制 .env.example 到运行环境（可选）
# 如果你的前端不需要在运行时读取这个文件，可以注释掉这一行
COPY .env.example /usr/share/nginx/html/.env

# 暴露 80 和 443 端口
EXPOSE 80 443

# 启动 nginx
CMD ["nginx", "-g", "daemon off;"]