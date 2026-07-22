module.exports = ({ env }) => ({
  host: env('HOST', process.env.HOST || '0.0.0.0'),
  port: env.int('PORT', process.env.PORT || 1337),
  app: env.array('APP_KEYS', [process.env.APP_KEY_1, process.env.APP_KEY_2]),
});
