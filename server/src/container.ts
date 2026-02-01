/**
 * Dependency Injection Container
 * Central place for managing dependencies and creating service instances
 * This demonstrates proper dependency management and makes testing easier
 */

import { ProductRepository } from './data/repositories/product.repository';
import { InventoryRepository } from './data/repositories/inventory.repository';
import { ProductService } from './business/product.service';
import { InventoryService } from './business/inventory.service';
import { ProductController } from './api/product.controller';
import { InventoryController } from './api/inventory.controller';

// Step 1: Create Repository instances (Data Access Layer)
const productRepository = new ProductRepository();
const inventoryRepository = new InventoryRepository();

// Step 2: Inject Repositories into Services (Business Logic Layer)
const productService = new ProductService(productRepository);
const inventoryService = new InventoryService(inventoryRepository, productRepository);

// Step 3: Inject Services into Controllers (HTTP Layer)
const productController = new ProductController(productService);
const inventoryController = new InventoryController(inventoryService);

// Export configured instances
export const container = {
  // Repositories
  productRepository,
  inventoryRepository,
  
  // Services
  productService,
  inventoryService,
  
  // Controllers
  productController,
  inventoryController,
};

export default container;
