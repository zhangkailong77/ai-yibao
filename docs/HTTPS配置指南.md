# HTTPS和域名配置完整执行计划

> 目标：为 ybystds.com 及其子域名配置SSL证书和HTTPS访问
>
> - 证书类型：泛域名证书 *.ybystds.com
> - HTTP端口：3006
> - HTTPS端口：443（标准端口）
> - 域名列表：ybystds.com, www.ybystds.com, demo.ybystds.com

---

## 📋 配置需求总结

| 需求 | 具体内容 |
|------|----------|
| **证书申请方式** | Certbot + Let's Encrypt（免费，自动化） |
| **证书类型** | 泛域名证书 `*.ybystds.com` |
| **域名列表** | ybystds.com, www.ybystds.com, demo.ybystds.com |
| **HTTP端口** | 3006 |
| **HTTPS端口** | 443（标准端口） |
| **域名服务商** | 阿里云 |
| **服务器IP** | 112.124.32.196 |

---

## 🎯 阶段一：DNS解析配置（阿里云）

### 步骤1.1：登录阿里云DNS控制台

1. 访问：https://dns.console.aliyun.com/
2. 登录你的阿里云账号

### 步骤1.2：添加DNS A记录

1. 在域名列表中找到 `ybystds.com`
2. 点击"解析"或"添加记录"
3. 添加以下3条记录：

| 主机记录 | 记录类型 | 记录值 | TTL | 说明 |
|----------|---------|--------|-----|------|
| `demo` | A | 112.124.32.196 | 600 | demo.ybystds.com |
| `www` | A | 112.124.32.196 | 600 | www.ybystds.com |
| `@` | A | 112.124.32.196 | 600 | ybystds.com（主域名） |

### 步骤1.3：验证DNS记录

1. 确认所有记录添加成功
2. 状态显示为"正常"
3. 等待DNS生效（通常10-30分钟）

---

## 🐐 阶段二：SSL证书申请（服务器端操作）

### 步骤2.1：SSH连接到服务器

```bash
ssh root@112.124.32.196
```

### 步骤2.2：安装Certbot

```bash
# 检查当前系统
cat /etc/os-release

# 安装certbot（根据系统选择）
# CentOS/Alibaba Cloud Linux
yum install -y certbot

# Ubuntu/Debian
apt-get update
apt-get install -y certbot

# 验证安装
certbot --version
```

### 步骤2.3：申请泛域名证书

**重要说明**：申请泛域名证书需要DNS验证，需要手动操作

**命令**：

```bash
# 申请泛域名证书 *.ybystds.com
certbot certonly --manual --preferred-challenges dns \
  -d "*.ybystds.com" -d "ybystds.com"
```

**执行过程**：
1. Certbot会提示创建DNS TXT记录
2. 按照提示在阿里云DNS控制台添加TXT记录
3. 添加后，按回车键让Certbot验证
4. 验证成功后，证书会自动保存

**添加DNS TXT记录示例**：

| 主机记录 | 记录类型 | 记录值 | TTL | 说明 |
|----------|---------|--------|-----|------|
| `_acme-challenge` | TXT | Certbot提供的验证字符串 | 600 | DNS验证 |

### 步骤2.4：证书验证成功

1. 等待Certbot验证DNS TXT记录
2. 验证成功后，证书会自动保存

### 步骤2.5：证书默认保存路径

- 证书：`/etc/letsencrypt/live/ybystds.com/fullchain.pem`
- 私钥：`/etc/letsencrypt/live/ybystds.com/privkey.pem`

### 步骤2.6：创建SSL证书目录并复制证书

```bash
# 创建ssl目录
mkdir -p /root/ssl
chmod 700 /root/ssl

# 复制证书文件
cp /etc/letsencrypt/live/ybystds.com/fullchain.pem /root/ssl/
cp /etc/letsencrypt/live/ybystds.com/privkey.pem /root/ssl/

# 设置权限
chmod 644 /root/ssl/*
chmod 600 /root/ssl/privkey.pem

# 验证证书文件
ls -la /root/ssl/
```

**预期输出**：

```
-rw-r--r-- 1 root root xxx xxx /root/ssl/fullchain.pem
-rw------- 1 root root xxx xxx /root/ssl/privkey.pem
```

### 步骤2.7：验证证书

```bash
# 查看证书信息
openssl x509 -in /root/ssl/fullchain.pem -text -noout | grep -E "Subject:|Not Before|Not After"
```

---

## 📝 阶段三：修改配置文件

### 步骤3.1：修改 nginx-https.conf 文件

**在本地电脑上编辑 `nginx-https.conf` 文件**：

**修改位置1（第2-3行）** - HTTP重定向域名：

```nginx
# 原代码
server {
    listen 3006;
    server_name your-domain.com www.your-domain.com;

# 修改为
server {
    listen 3006;
    server_name ybystds.com www.ybystds.com demo.ybystds.com;
```

**修改位置2（第10-11行）** - HTTPS域名：

```nginx
# 原代码
server {
    listen 443 ssl http2;
    server_name your-domain.com www.your-domain.com;

# 修改为
server {
    listen 443 ssl http2;
    server_name ybystds.com www.ybystds.com demo.ybystds.com;
```

**完整的nginx-https.conf配置**：

```nginx
server {
    listen 3006;
    server_name ybystds.com www.ybystds.com demo.ybystds.com;

    # 强制跳转到 HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name ybystds.com www.ybystds.com demo.ybystds.com;
    root /usr/share/nginx/html;
    index index.html;

    # SSL 证书配置
    ssl_certificate /etc/nginx/ssl/fullchain.pem;
    ssl_certificate_key /etc/nginx/ssl/privkey.pem;

    # SSL 优化配置
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 10m;

    # HSTS（开启后一年内都强制HTTPS）
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Gzip 压缩
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types
        text/plain
        text/css
        text/xml
        text/javascript
        application/json
        application/javascript
        application/xml+rss
        application/rss+xml
        font/truetype
        font/opentype
        application/vnd.ms-fontobject
        image/svg+xml;

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        try_files $uri =404;
    }

    # 处理 React Router 的 SPA 路由
    location / {
        try_files $uri $uri/ /index.html;
        add_header Cache-Control "no-cache";
    }

    # 健康检查端点
    location /health {
        access_log off;
        return 200 "healthy\n";
        add_header Content-Type text/plain;
    }

    # 安全头部
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;

    # 禁止访问隐藏文件
    location ~ /\. {
        deny all;
        access_log off;
        log_not_found off;
    }
}
```

---

### 步骤3.2：修改 Dockerfile 文件

**在本地电脑上编辑 `Dockerfile` 文件**：

**需要修改的位置（第34行）**：

```dockerfile
# 原代码
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 修改为
COPY nginx-https.conf /etc/nginx/conf.d/default.conf
```

**完整的修改后Dockerfile**：

```dockerfile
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
```

---

### 步骤3.3：修改 docker-compose.yml 文件

**在本地电脑上编辑 `docker-compose.yml` 文件**：

**需要修改的内容**：
- 移除 `version` 字段（已过时）
- 添加 `"443:443"` 端口映射
- 添加 SSL 证书挂载 `- /root/ssl:/etc/nginx/ssl:ro`

**完整的修改后docker-compose.yml**：

```yaml
services:
  web:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: medical-competition-web
    ports:
      - "3006:80"
      - "443:443"
    volumes:
      - /root/ssl:/etc/nginx/ssl:ro
    restart: unless-stopped
    environment:
      - TZ=Asia/Shanghai
    networks:
      - app-network

networks:
  app-network:
    driver: bridge
```

**说明**：
- 移除了 `version: '3.8'`（已过时）
- 添加了 `"443:443"` 端口映射
- 添加了SSL证书挂载：`- /root/ssl:/etc/nginx/ssl:ro`
- 使用 `:ro` 表示只读挂载，更安全

---

## 📤 阶段四：上传修改后的文件到服务器

### 步骤4.1：在本地构建镜像（可选，推荐）

```bash
# 在本地项目目录执行
docker compose build
```

### 步骤4.2：上传配置文件到服务器

**在本地电脑上执行**：

```bash
# 如果在本地构建了镜像，上传整个项目
# 方法1：使用 scp 上传
cd /path/to/your/project
scp -r . root@112.124.32.196:/root/ai-yibao/

# 如果只上传修改的配置文件
scp nginx-https.conf Dockerfile docker-compose.yml root@112.124.32.196:/root/ai-yibao/

# 或者使用其他上传方式
# - 使用 FTP/SFTP 工具上传
# - 使用 VSCode 的 SSH 插件直接编辑服务器上的文件
```

---

## 🏗️ 阶段五：重建Docker容器

### 步骤5.1：停止并删除旧容器

```bash
# 停止容器
docker stop medical-competition-web

# 删除容器
docker rm medical-competition-web

# 验证容器已删除
docker ps -a | grep medical-competition-web
```

### 步骤5.2：重新构建镜像

```bash
# 进入项目目录
cd ~/ai-yibao

# 清理旧的构建缓存（可选）
docker system prune -f

# 重新构建镜像
docker compose build

# 查看构建的镜像
docker images | grep ai-yibao-web
```

### 步骤5.3：启动新容器

```bash
# 启动容器
docker compose up -d

# 查看容器运行状态
docker ps | grep medical-competition-web

# 查看容器日志
docker compose logs -f
```

**预期结果**：
- 容器状态显示 `Up X minutes`
- 端口映射显示：
  - `0.0.0.0:3006->80/tcp`
  - `0.0.0.0:443->443/tcp`

---

## 🔐 阶段六：服务器安全配置

### 步骤6.1：阿里云安全组配置

**操作步骤**：
1. 登录阿里云控制台
2. 进入ECS → 找到你的实例 → 点击"安全组"
3. 点击"配置规则"

**需要添加的规则**：

| 协议类型 | 端口范围 | 授权对象 | 优先级 | 描述 |
|----------|---------|----------|--------|------|
| TCP | 3006/3006 | 0.0.0.0/0 | 1 | HTTP端口 |
| TCP | 443/443 | 0.0.0.0/0 | 1 | HTTPS端口 |

**添加方式**：
- 点击"添加规则"
- 填写上述配置
- 点击"确定"保存

---

### 步骤6.2：服务器防火墙配置

**在服务器上执行以下命令**：

```bash
# 检查防火墙状态
systemctl status firewalld

# 如果防火墙未运行，启动它
systemctl start firewalld
systemctl enable firewalld

# 开放3006端口（HTTP）
firewall-cmd --permanent --add-port=3006/tcp

# 开放443端口（HTTPS）
firewall-cmd --permanent --add-port=443/tcp

# 重新加载防火墙配置
firewall-cmd --reload

# 验证端口是否已开放
firewall-cmd --list-ports
```

**预期输出**：

```
3006/tcp
443/tcp
```

---

## 🧪 阶段七：DNS验证和测试

### 步骤7.1：DNS解析验证

**在本地电脑执行**：

```bash
# Windows
nslookup ybystds.com
nslookup www.ybystds.com
nslookup demo.ybystds.com

# Linux/Mac
dig ybystds.com
dig www.ybystds.com
dig demo.ybystds.com

# 或者使用ping
ping ybystds.com
ping www.ybystds.com
ping demo.ybystds.com
```

**预期结果**：
- 所有域名都应该返回 `112.124.32.196`

---

### 步骤7.2：服务器内测试

**在服务器上执行**：

```bash
# 测试HTTP端口
curl -I http://localhost:3006

# 预期输出：HTTP/1.1 301 Moved Permanently
# Location: https://...

# 测试HTTPS端口
curl -I https://localhost:443

# 预期输出：HTTP/1.1 200 OK
```

---

### 步骤7.3：浏览器测试

**测试地址列表**：

| 访问类型 | 地址 | 预期结果 |
|----------|------|----------|
| HTTP主域名 | http://ybystds.com:3006 | 自动跳转到HTTPS |
| HTTP子域名 | http://demo.ybystds.com:3006 | 自动跳转到HTTPS |
| HTTP www | http://www.ybystds.com:3006 | 自动跳转到HTTPS |
| HTTPS主域名 | https://ybystds.com | 正常显示网站 |
| HTTPS子域名 | https://demo.ybystds.com | 正常显示网站 |
| HTTPS www | https://www.ybystds.com | 正常显示网站 |

**浏览器验证步骤**：
1. 访问 http://ybystds.com:3006
2. 确认自动跳转到 https://ybystds.com
3. 点击地址栏的锁形图标
4. 查看SSL证书详细信息
5. 确认证书有效，覆盖 *.ybystds.com

---

## 🔄 阶段八：SSL证书自动续期

### 步骤8.1：配置Certbot自动续期

**Certbot默认会配置自动续期**，验证配置：

```bash
# 查看certbot定时任务
systemctl list-timers | grep certbot

# 查看certbot服务状态
systemctl status certbot.timer
```

**预期结果**：
- 显示定时任务已配置
- 状态显示为 "active (running)"

---

### 步骤8.2：创建证书续期后自动重启容器

**创建续期脚本**：

```bash
# 创建续期脚本
cat > /root/renew-ssl.sh << 'EOF'
#!/bin/bash

# 续期证书
certbot renew --quiet

# 复制新证书到ssl目录
cp /etc/letsencrypt/live/ybystds.com/fullchain.pem /root/ssl/
cp /etc/letsencrypt/live/ybystds.com/privkey.pem /root/ssl/

# 设置权限
chmod 644 /root/ssl/fullchain.pem
chmod 600 /root/ssl/privkey.pem

# 重启Docker容器
cd /root/ai-yibao
docker compose restart

echo "证书续期完成，容器已重启"
EOF

# 添加执行权限
chmod +x /root/renew-ssl.sh
```

---

### 步骤8.3：测试续期脚本

```bash
# 运行脚本测试
/root/renew-ssl.sh

# 查看容器是否重启
docker ps | grep medical-competition-web
```

**注意**：因为使用了挂载的SSL证书（`/root/ssl:/etc/nginx/ssl:ro`），证书更新后需要复制到 `/root/ssl/` 目录。

---

## ✅ 阶段九：最终验证和监控

### 步骤9.1：最终检查清单

#### DNS解析
- [ ] DNS解析正确（ybystds.com, www.ybystds.com, demo.ybystds.com 都指向 112.124.32.196）
- [ ] 阿里云安全组开放3006和443端口
- [ ] 服务器防火墙开放3006和443端口
- [ ] SSL证书已申请并复制到 /root/ssl/
- [ ] nginx-https.conf 已修改域名
- [ ] Dockerfile 已使用 nginx-https.conf
- [ ] docker-compose.yml 已添加443端口和SSL挂载
- [ ] Docker容器正在运行
- [ ] 端口映射正确（3006:80, 443:443）

#### 访问测试
- [ ] DNS解析正确（ybystds.com, www.ybystds.com, demo.ybystds.com 都指向 112.124.32.196）
- [ ] 阿里云安全组开放3006和443端口
- [ ] 服务器防火墙开放3006和443端口
- [ ] SSL证书已申请并复制到 /root/ssl/
- [ ] nginx-https.conf 已修改域名
- [ ] Dockerfile 已使用 nginx-https.conf
- [ ] docker-compose.yml 已添加443端口和SSL挂载
- [ ] Docker容器正在运行
- [ ] 端口映射正确（3006:80, 443:443）

#### 自动续期
- [ ] Certbot定时任务已配置
- [ ] 续期脚本已创建
- [ ] 续期脚本测试通过

---

### 步骤9.2：访问测试

**完整测试流程**：

1. **HTTP访问测试**：
   - http://ybystds.com:3006 → 自动跳转到 https://ybystds.com
   - http://www.ybystds.com:3006 → 自动跳转到 https://www.ybystds.com
   - http://demo.ybystds.com:3006 → 自动跳转到 https://demo.ybystds.com

2. **HTTPS访问测试**：
   - https://ybystds.com → 正常显示
   - https://www.ybystds.com → 正常显示
   - https://demo.ybystds.com → 正常显示

3. **SSL证书验证**：
   - 点击地址栏的锁形图标
   - 查看证书详情
   - 确认证书颁发机构为 Let's Encrypt
   - 确认证书有效期为90天
   - 确认证书覆盖 *.ybystds.com

---

## 📊 文件修改汇总表

| 文件 | 行号 | 修改内容 |
|------|------|----------|
| **nginx-https.conf** | 2-3 | `server_name your-domain.com www.your-domain.com` → `server_name ybystds.com www.ybystds.com demo.ybystds.com` |
| **nginx-https.conf** | 10-11 | 同上，修改HTTPS域名配置 |
| **Dockerfile** | 34 | `COPY nginx.conf` → `COPY nginx-https.conf` |
| **Dockerfile** | 41 | `EXPOSE 80` → `EXPOSE 80 443` |
| **docker-compose.yml** | 1 | 删除 `version: '3.8'` |
| **docker-compose.yml** | 10 | 添加 `"443:443"` |
| **docker-compose.yml** | 12-14后 | 添加 SSL 证书挂载 `- /root/ssl:/etc/nginx/ssl:ro` |

---

## ⚠️ 重要注意事项

1. **DNS生效时间**：DNS解析生效可能需要10分钟到1小时，请耐心等待
2. **证书有效期**：Let's Encrypt证书有效期为90天，自动续期需要配置正确
3. **HTTP强制跳转**：访问 http:// 会自动跳转到 https://
4. **HSTS配置**：开启了HSTS，一旦访问过HTTPS，浏览器会强制使用HTTPS访问一年
5. **SSL证书挂载**：使用只读挂载 `:ro`，更安全
6. **泛域名证书**：证书覆盖所有子域名（*.ybystds.com），可以添加新的子域名无需重新申请证书

---

## 🐛 常见问题排查

### 问题1：DNS解析不生效
**解决方案**：
- 等待DNS生效（通常10分钟-1小时）
- 刷新本地DNS缓存
- 尝试使用不同DNS服务器（如 8.8.8.8）

### 问题2：无法申请SSL证书
**解决方案**：
- 检查DNS TXT记录是否正确添加
- 使用 `dig _acme-challenge.ybystds.com TXT` 验证
- 确保阿里云DNS记录状态为"正常"

### 问题3：容器启动失败
**解决方案**：

```bash
# 查看容器日志
docker compose logs -f

# 检查nginx配置
docker exec medical-competition-web cat /etc/nginx/conf.d/default.conf

# 检查SSL证书文件
docker exec medical-competition-web ls -la /etc/nginx/ssl/
```

### 问题4：访问404或502错误
**解决方案**：
- 检查容器是否正常运行
- 检查端口映射是否正确
- 检查防火墙是否开放
- 检查阿里云安全组是否开放

### 问题5：镜像构建失败
**解决方案**：

```bash
# 清理 Docker 缓存
docker system prune -a

# 重新构建
docker compose build --no-cache
```

### 问题6：内存不足
**解决方案**：

```bash
# 限制容器内存
docker run -d \
  --name medical-competition-web \
  -p 3006:80 \
  -p 443:443 \
  -m 512m \
  --restart unless-stopped \
  ai-yibao-web:latest
```

---

## 📋 执行顺序总结

**按照以下顺序执行**：

1. **DNS解析** - 阿里云DNS控制台（本地操作）
2. **SSL证书申请** - 服务器SSH操作
3. **配置文件修改** - 本地编辑
4. **上传配置文件** - 本地到服务器
5. **重建Docker容器** - 服务器操作
6. **安全配置** - 阿里云控制台 + 服务器
7. **DNS验证** - 本地测试
8. **访问测试** - 本地浏览器
9. **自动续期配置** - 服务器操作

---

## 🎯 完成标志

配置完成后，你应该能够：

- ✅ 通过 http://ybystds.com:3006 访问（自动跳转到HTTPS）
- ✅ 通过 https://ybystds.com 访问（无需加端口号）
- ✅ 通过 https://demo.ybystds.com 访问
- ✅ 浏览器显示绿色锁形图标
- ✅ SSL证书覆盖 *.ybystds.com 泛域名
- ✅ 证书自动续期
- ✅ HTTP自动跳转到HTTPS

---

## 📞 需要帮助？

如果在执行过程中遇到问题，请检查：

1. 每个步骤的预期输出是否正确
2. 容器日志是否有错误信息
3. DNS解析是否正确
4. 防火墙和安全组是否正确配置

---

**文档版本**：v1.0
**最后更新**：2026-03-01
**适用范围**：ybystds.com 及其子域名HTTPS配置
