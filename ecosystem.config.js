module.exports = {
  apps: [{
    name: 'thesis-cms',
    script: './node_modules/@strapi/strapi/bin/strapi.js',
    args: 'start',
    instances: 'max',
    exec_mode: 'cluster',
    exp_backoff_restart_delay: 100,
    time: true,
    env: { NODE_ENV: 'production' }
  }]
};
