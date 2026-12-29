module.exports = {
  apps: [
    {
      name: 'api-gateway',
      script: 'java',
      args: '-jar target/api-gateway-1.0.0.jar',
      cwd: __dirname,
      env: {
        CONFIG_SERVER_URL: 'http://internal-config-lb.internal:8888',
        EUREKA_URL: 'http://registry-1.internal:8761/eureka/,http://registry-2.internal:8761/eureka/',
        CORS_ALLOWED_ORIGINS: 'https://YOUR_STATIC_WEB_APP.azurestaticapps.net',
      },
      autorestart: true,
      min_uptime: '10s',
      max_restarts: 20,
      restart_delay: 5000,
      max_memory_restart: '512M',
      out_file: '/var/log/pm2/api-gateway-out.log',
      error_file: '/var/log/pm2/api-gateway-error.log',
      merge_logs: true,
      time: true,
    },
  ],
};
