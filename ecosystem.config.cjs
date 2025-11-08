module.exports = {
  apps: [
    {
      name: 'nuxt-file-demo',
      script: './.output/server/index.mjs',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        PORT: 5000,
        HOST: '0.0.0.0'
      },
      // 日志配置
      error_file: './logs/pm2-error.log',
      out_file: './logs/pm2-out.log',
      log_file: './logs/pm2-combined.log',
      time: true,
      
      // 自动重启配置
      watch: false,
      max_memory_restart: '1G',
      
      // 重启延迟
      restart_delay: 1000
    }
  ]
}
