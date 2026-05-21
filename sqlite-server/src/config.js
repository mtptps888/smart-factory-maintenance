module.exports = {
  corsOptions: {
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : ['http://localhost:3000', 'http://localhost:5000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  },
  
  database: {
    type: 'sqlite',
    path: process.env.DATABASE_PATH || './data/factory.db'
  },

  jwt: {
    secret: process.env.JWT_SECRET || 'your-secret-key',
    expiresIn: '7d'
  },

  logging: {
    level: process.env.LOG_LEVEL || 'info',
    format: 'json'
  },

  server: {
    port: process.env.PORT || 6000,
    environment: process.env.NODE_ENV || 'development'
  }
};