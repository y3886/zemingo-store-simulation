import { Product } from '../shared/types';
import { ProductRepository } from '../data/repositories/product.repository';
import { ConflictError, ValidationError } from '../utils/AppError';
import { logger } from '../utils/logger';
import { config } from '../config';

/**
 * Product Service - Business Logic Layer
 * Handles all product-related business rules and validations
 * Decoupled from HTTP layer (Controller) and Data layer (Repository)
 */
export class ProductService {
  constructor(private productRepository: ProductRepository) {}

  /**
   * Retrieves all products
   */
  getAll(): Product[] {
    logger.debug('ProductService: Fetching all products');
    return this.productRepository.getAll();
  }

  /**
   * Adds a new product with business validations
   * @throws {ValidationError} if product name is invalid
   * @throws {ConflictError} if product already exists
   */
  add(name: string): Product {
    // Business Rule 1: Validate product name length
    const { nameMinLength, nameMaxLength } = config.validation.product;
    if (!name || name.trim().length < nameMinLength) {
      throw new ValidationError(`Product name must be at least ${nameMinLength} character(s)`);
    }
    if (name.trim().length > nameMaxLength) {
      throw new ValidationError(`Product name must not exceed ${nameMaxLength} characters`);
    }

    // Business Rule 2: Check for duplicates
    if (this.productRepository.exists(name.trim())) {
      logger.warn(`ProductService: Attempt to add duplicate product: ${name}`);
      throw new ConflictError(`Product '${name}' already exists`);
    }

    // Create and save product
    const product = this.productRepository.add({ name: name.trim() });
    logger.info(`ProductService: Added new product: ${product.name}`);
    return product;
  }

  /**
   * Checks if a product exists by name
   */
  exists(name: string): boolean {
    return this.productRepository.exists(name);
  }
}
