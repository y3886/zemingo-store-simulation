// Centralized Configuration Management
// This demonstrates production-ready configuration handling

export const config = {
  // Server Configuration
  port: parseInt(process.env.PORT || '3001', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // API Configuration
  apiPrefix: '/api/v1',
  
  // Validation Rules
  validation: {
    product: {
      nameMinLength: 1,
      nameMaxLength: 50,
    },
    inventory: {
      quantityMin: 1,
      quantityMax: 999999,
    },
  },
  
  // CORS Configuration
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  },
  
  // Logging Configuration
  logging: {
    level: process.env.LOG_LEVEL || 'info',
  },
};

export default config;
