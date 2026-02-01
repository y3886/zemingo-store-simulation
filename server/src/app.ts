import express from 'express';
import cors from 'cors';
import { config } from './config';
import { container } from './container';
import { errorHandler } from './middlewares/errorHandler';
import { requestLogger } from './middlewares/requestLogger';
import { logger } from './utils/logger';
import productControllerFactory from './api/product.controller';
import inventoryControllerFactory from './api/inventory.controller';

/**
 * Express Application Setup
 * Demonstrates professional server architecture with:
 * - Dependency Injection via Container
 * - Centralized error handling
 * - Request logging
 * - Clean separation of concerns
 */

const app = express();

// ==================== Middleware Setup ====================

// CORS - Allow cross-origin requests from client
app.use(
  cors({
    origin: config.cors.origin,
    credentials: config.cors.credentials,
  })
);

// Body Parser - Parse JSON requests
app.use(express.json());

// Request Logger - Log all incoming requests
app.use(requestLogger);

// ==================== Health Check Route ====================

app.get('/', (req, res) => {
  res.json({
    service: 'Store Simulation API',
    status: 'healthy',
    version: '2.0.0',
    environment: config.nodeEnv,
  });
});

// ==================== API Routes (using DI Container) ====================

app.use(`${config.apiPrefix}/product`, productControllerFactory(container.productService));
app.use(`${config.apiPrefix}/inventory`, inventoryControllerFactory(container.inventoryService));

// Backward compatibility routes (without /api/v1 prefix)
app.use('/product', productControllerFactory(container.productService));
app.use('/inventory', inventoryControllerFactory(container.inventoryService));

// ==================== Error Handling ====================

// Centralized error handler (must be last)
app.use(errorHandler);

// ==================== Server Startup ====================

const PORT = config.port;
app.listen(PORT, () => {
  logger.info(`🚀 Server running on port ${PORT}`);
  logger.info(`📦 Environment: ${config.nodeEnv}`);
  logger.info(`🔗 API Base: ${config.apiPrefix}`);
  logger.info(`✅ Ready to accept requests`);
});

export default app;

