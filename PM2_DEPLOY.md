# PM2 部署指南

## 📦 使用 PM2 运行 Nuxt 应用

### 1️⃣ 构建应用
```bash
npm run build
```

### 2️⃣ 启动应用
```bash
# 使用 PM2 启动
npm run pm2:start

# 或直接使用 PM2 命令
pm2 start ecosystem.config.cjs
```

### 3️⃣ 常用 PM2 命令

#### 查看应用状态
```bash
pm2 logs nuxt-file-demo
# 或
pm2 list
```
pm2 logs nuxt-file-demo --lines 100
#### 查看日志
```bash
npm run pm2:logs
pm2 show nuxt-file-demo
pm2 logs my-nuxt-app
```

#### 实时监控
```bash
npm run pm2:monit
```

#### 重启应用
```bash
npm run pm2:restart
```

#### 停止应用
```bash
npm run pm2:stop
```

#### 删除应用（从 PM2 列表中移除）
```bash
npm run pm2:delete
```

### 4️⃣ 开机自启动

#### Windows 系统
```bash
# 安装 pm2-windows-startup
npm install pm2-windows-startup -g
pm2-startup install

# 保存当前 PM2 进程列表
pm2 save
```

#### Linux/Mac 系统
```bash
# 生成启动脚本
pm2 startup

# 保存当前 PM2 进程列表
pm2 save
```

### 5️⃣ 更新部署流程

```bash
# 1. 拉取最新代码
git pull

# 2. 安装依赖（如有变化）
npm install

# 3. 重新构建
npm run build

# 4. 重启应用（零停机）
npm run pm2:restart
```

### 6️⃣ PM2 配置说明

配置文件：`ecosystem.config.cjs`

主要配置项：
- **name**: 应用名称
- **port**: 运行端口（默认 3000）
- **instances**: 'max' 表示使用所有 CPU 核心
- **exec_mode**: 'cluster' 集群模式，提高性能
- **max_memory_restart**: 内存超过 1GB 自动重启
- **logs**: 日志文件保存在 `./logs` 目录

### 7️⃣ 环境变量

修改 `ecosystem.config.cjs` 中的 `env` 配置：

```javascript
env: {
  NODE_ENV: 'production',
  PORT: 3000,
  // 添加其他环境变量
}
```

### 8️⃣ 多环境配置

```javascript
// ecosystem.config.cjs
apps: [{
  // ...
  env_development: {
    NODE_ENV: 'development',
    PORT: 3001
  },
  env_production: {
    NODE_ENV: 'production',
    PORT: 3000
  }
}]
```

使用指定环境启动：
```bash
pm2 start ecosystem.config.cjs --env production
pm2 start ecosystem.config.cjs --env development
```

### 9️⃣ 故障排查

#### 查看详细日志
```bash
pm2 logs my-nuxt-app --lines 100
```

#### 查看应用详细信息
```bash
pm2 show my-nuxt-app
```

#### 重置所有应用
```bash
pm2 kill
```

### 🔟 性能优化建议

1. **集群模式**: 已配置，充分利用多核 CPU
2. **内存限制**: 设置为 1GB，防止内存泄漏
3. **日志轮转**: 
```bash
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 7
```

### 📊 监控面板

#### PM2 Plus（官方云监控）
```bash
pm2 link [secret_key] [public_key]
```

#### 本地监控
```bash
npm run pm2:monit
```

---

## 🚀 快速开始

```bash
# 一键部署
npm run build && npm run pm2:start

# 查看状态
npm run pm2:status
```
