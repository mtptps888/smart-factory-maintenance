module.exports = {
  corsOptions: {
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : ['http://localhost:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  },

  jwt: {
    secret: process.env.JWT_SECRET || 'your-secret-key',
    expiresIn: '7d'
  },

  api: {
    prefix: '/api',
    timeout: 30000
  },

  server: {
    port: process.env.PORT || 5000,
    environment: process.env.NODE_ENV || 'development'
  }
};