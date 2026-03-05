# 阿里云 Docker 部署指南

## 📋 部署前准备

### 1. 确保本地环境
- Docker 已安装
- Node.js 已安装（可选，用于本地测试）

### 2. 准备代码
确保以下文件已创建：
- ✅ Dockerfile
- ✅ .dockerignore
- ✅ nginx.conf
- ✅ docker-compose.yml

### 3. 检查 public 目录
确保所有静态资源已放在 `public/` 目录下：
```
public/
├── logo.png
├── slogan.png
├── home.mp4
├── home.png
├── news1.png ~ news4.png
├── qr1.png ~ qr8.png
├── 专家1.png ~ 专家5.png
└── ... (其他静态文件)
```

---

## 🚀 部署步骤

### 方案一：使用 docker-compose（推荐）

#### 1. 本地测试构建
```bash
# 进入项目目录
cd /home/yanzhiedu/yanzhi/global-tech-competition(8)

# 使用 docker-compose 构建和运行
docker-compose up -d

# 查看日志
docker-compose logs -f

# 测试访问
curl http://localhost:3006
```

#### 2. 打包镜像
```bash
# 构建镜像（注意最后的点）
docker-compose build

# 或直接使用 docker build
docker build -t medical-competition:latest .

# 查看构建的镜像
docker images | grep medical-competition
```

#### 3. 导出镜像
```bash
# 导出为 tar 文件
docker save medical-competition:latest | gzip > medical-competition.tar.gz

# 查看文件大小
ls -lh medical-competition.tar.gz
```

#### 4. 上传到阿里云服务器
```bash
# 使用 scp 上传（替换为你的服务器IP）
scp medical-competition.tar.gz root@your-server-ip:/root/

# 或使用其他方式上传（FTP、OSS等）
```

---

### 方案二：直接在阿里云服务器构建

#### 1. 连接到阿里云服务器
```bash
ssh root@your-server-ip
```

#### 2. 安装 Docker（如果未安装）
```bash
# 安装 Docker
curl -fsSL https://get.docker.com | sh

# 启动 Docker 服务
systemctl start docker
systemctl enable docker

# 验证安装
docker --version
```

#### 3. 上传代码到服务器
```bash
# 在本地执行（替换为你的服务器IP）
scp -r /home/yanzhiedu/yanzhi/global-tech-competition(8)/* root@your-server-ip:/root/app/

# 或使用 Git 克隆
git clone <your-repo-url> /root/app
cd /root/app
```

#### 4. 在服务器上构建镜像
```bash
cd /root/app

# 构建镜像
docker build -t medical-competition:latest .

# 查看镜像
docker images
```

#### 5. 运行容器
```bash
# 运行容器
docker run -d \
  --name medical-competition \
  -p 3006:80 \
  --restart unless-stopped \
  medical-competition:latest

# 查看运行状态
docker ps

# 查看日志
docker logs -f medical-competition

# 测试访问
curl http://localhost:3006
```

---

## 🔧 配置 SSL 证书（HTTPS）

### 方案一：使用 Certbot + Let's Encrypt

#### 1. 安装 Certbot
```bash
# 安装 Certbot
yum install -y certbot  # CentOS/Alibaba Cloud Linux
# 或
apt-get install -y certbot  # Ubuntu/Debian

# 获取证书
certbot certonly --standalone -d your-domain.com

# 证书位置
# /etc/letsencrypt/live/your-domain.com/fullchain.pem
# /etc/letsencrypt/live/your-domain.com/privkey.pem
```

#### 2. 创建 SSL 证书目录
```bash
mkdir -p /root/ssl
cp /etc/letsencrypt/live/your-domain.com/fullchain.pem /root/ssl/
cp /etc/letsencrypt/live/your-domain.com/privkey.pem /root/ssl/
chmod 644 /root/ssl/*
```

#### 3. 更新 nginx.conf（HTTPS 配置）
```bash
# 修改 nginx.conf，添加 HTTPS 配置
# 见下方的 nginx-https.conf
```

#### 4. 使用新配置重新构建
```bash
docker stop medical-competition
docker rm medical-competition

docker run -d \
  --name medical-competition \
  -p 3006:80 \
  -v /root/ssl:/etc/nginx/ssl:ro \
  --restart unless-stopped \
  medical-competition:latest
```

---

### 方案二：使用阿里云 SSL 证书

#### 1. 购买/申请 SSL 证书
- 登录阿里云控制台
- 进入"数字证书管理服务"
- 购买或申请免费证书
- 下载证书文件（.pem 和 .key）

#### 2. 上传证书到服务器
```bash
# 创建证书目录
mkdir -p /root/ssl

# 上传证书文件
scp your-domain.pem root@your-server-ip:/root/ssl/
scp your-domain.key root@your-server-ip:/root/ssl/
```

#### 3. 挂载证书运行容器
```bash
docker run -d \
  --name medical-competition \
  -p 3006:80 \
  -v /root/ssl:/etc/nginx/ssl:ro \
  --restart unless-stopped \
  medical-competition:latest
```

---

## 📊 监控和管理

### 查看容器状态
```bash
# 查看运行中的容器
docker ps

# 查看所有容器
docker ps -a

# 查看容器日志
docker logs -f medical-competition

# 查看容器资源使用
docker stats medical-competition
```

### 容器管理
```bash
# 停止容器
docker stop medical-competition

# 启动容器
docker start medical-competition

# 重启容器
docker restart medical-competition

# 删除容器
docker stop medical-competition
docker rm medical-competition
```

### 更新部署
```bash
# 1. 构建新镜像
docker build -t medical-competition:v2 .

# 2. 停止并删除旧容器
docker stop medical-competition
docker rm medical-competition

# 3. 运行新容器
docker run -d \
  --name medical-competition \
  -p 3006:80 \
  --restart unless-stopped \
  medical-competition:v2

# 4. 清理旧镜像（可选）
docker rmi medical-competition:latest
```

---

## 🌐 域名配置

### 配置 DNS 解析
1. 登录阿里云 DNS 控制台
2. 添加 A 记录：
   - 记录类型：A
   - 主机记录：@ 或 www
   - 记录值：你的阿里云服务器公网 IP
   - TTL：600

3. 等待 DNS 生效（通常几分钟到1小时）

4. 测试访问：
```bash
# 本地测试
ping your-domain.com
curl http://your-domain.com
```

---

## 🔐 安全配置

### 防火墙设置
```bash
# CentOS/Alibaba Cloud Linux
firewall-cmd --permanent --add-port=3006/tcp
firewall-cmd --reload

# Ubuntu/Debian
ufw allow 3006/tcp
ufw reload
```

### 安全组配置（阿里云控制台）
1. 登录阿里云 ECS 控制台
2. 找到你的实例
3. 进入"安全组" → "配置规则"
4. 添加入方向规则：
    - 协议类型：TCP
    - 端口范围：3006/3006
    - 授权对象：0.0.0.0/0

---

## 🐛 常见问题

### 1. 静态资源 404
**原因**：nginx 配置问题或文件路径错误

**解决**：
```bash
# 检查容器内文件
docker exec medical-competition ls -la /usr/share/nginx/html

# 检查 nginx 配置
docker exec medical-competition cat /etc/nginx/conf.d/default.conf
```

### 2. 刷新页面 404
**原因**：React Router 配置问题

**解决**：确保 nginx.conf 中有正确的 try_files 配置
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### 3. 容器无法访问
**检查**：
```bash
# 检查容器是否运行
docker ps | grep medical-competition

# 检查端口是否开放
netstat -tlnp | grep 3006

# 检查防火墙
firewall-cmd --list-all

# 检查安全组（阿里云控制台）
```

### 4. 镜像构建失败
**检查**：
```bash
# 清理 Docker 缓存
docker system prune -a

# 重新构建
docker build --no-cache -t medical-competition:latest .
```

### 5. 内存不足
**解决**：
```bash
# 限制容器内存
docker run -d \
  --name medical-competition \
  -p 3006:80 \
  -m 512m \
  --restart unless-stopped \
  medical-competition:latest
```

---

## 📝 注意事项

1. **环境变量**：如果需要在构建时使用环境变量，在 Dockerfile 中添加
2. **API 配置**：如果有后端 API，确保 CORS 配置正确
3. **日志管理**：定期清理日志或配置日志轮转
4. **备份**：定期备份数据和配置文件
5. **监控**：建议配置监控和告警

---

## 🎯 部署检查清单

- [ ] Dockerfile 已创建
- [ ] .dockerignore 已创建
- [ ] nginx.conf 已创建
- [ ] public 目录包含所有静态资源
- [ ] 本地构建测试通过
- [ ] 镜像构建成功
- [ ] 容器运行正常
- [ ] 可以通过 IP 访问
- [ ] 域名 DNS 已配置
- [ ] 可以通过域名访问
- [ ] HTTPS 证书已配置（如需要）
- [ ] 防火墙和安全组已配置
- [ ] 监控和日志已配置

---

## 📚 参考资源

- [Docker 官方文档](https://docs.docker.com/)
- [Nginx 官方文档](https://nginx.org/en/docs/)
- [阿里云 ECS 文档](https://help.aliyun.com/product/25365.html)
- [阿里云 SSL 证书](https://www.aliyun.com/product/cas)
