import { products } from '../db-context';
import { Product } from '../../shared/types';

/**
 * Product Repository - Data Access Layer
 * Manages product data persistence (currently in-memory)
 * Designed to be easily swapped with a real database implementation
 */
export class ProductRepository {
  /**
   * Retrieves all products
   */
  getAll(): Product[] {
    return products;
  }

  /**
   * Adds a new product to the store
   */
  add(product: Product): Product {
    products.push(product);
    return product;
  }

  /**
   * Checks if a product exists by name
   */
  exists(name: string): boolean {
    return products.some((p) => p.name === name);
  }
}
