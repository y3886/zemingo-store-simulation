import { InventoryItem } from '../shared/types';
import { InventoryRepository } from '../data/repositories/inventory.repository';
import { ProductRepository } from '../data/repositories/product.repository';
import { BusinessRuleError, ValidationError } from '../utils/AppError';
import { logger } from '../utils/logger';
import { config } from '../config';

/**
 * Inventory Service - Business Logic Layer
 * Handles inventory management with complex business rules
 * Demonstrates proper service-to-service communication (ProductRepository dependency)
 */
export class InventoryService {
  constructor(
    private inventoryRepository: InventoryRepository,
    private productRepository: ProductRepository
  ) {}

  /**
   * Retrieves all inventory items
   */
  getAll(): InventoryItem[] {
    logger.debug('InventoryService: Fetching all inventory items');
    return this.inventoryRepository.getAll();
  }

  /**
   * Private helper: Validates inventory items
   * DRY principle - shared validation logic
   * @throws {ValidationError} if inventory data is invalid
   * @throws {BusinessRuleError} if products don't exist
   */
  private validateInventoryItems(items: InventoryItem[]): void {
    // Validate input format
    if (!items || !Array.isArray(items)) {
      throw new ValidationError('Inventory must be an array');
    }

    // Validate each item
    const { quantityMin, quantityMax } = config.validation.inventory;
    for (const item of items) {
      if (!item.name || typeof item.name !== 'string') {
        throw new ValidationError('Each inventory item must have a valid name');
      }
      
      if (typeof item.quantity !== 'number' || item.quantity < quantityMin || item.quantity > quantityMax) {
        throw new ValidationError(
          `Quantity for '${item.name}' must be between ${quantityMin} and ${quantityMax}`
        );
      }
    }

    // Validate all products exist
    const allProducts = this.productRepository.getAll();
    const validProductNames = new Set(allProducts.map((p) => p.name));

    const invalidItems = items.filter((item) => !validProductNames.has(item.name)).map((item) => item.name);

    if (invalidItems.length > 0) {
      logger.warn(
        `InventoryService: Attempt to use non-existent products: ${invalidItems.join(', ')}`
      );
      throw new BusinessRuleError(
        `The following products do not exist in the product catalog: ${invalidItems.join(', ')}`
      );
    }
  }

  /**
   * Updates inventory with MERGE logic - adds quantities to existing items
   * @throws {ValidationError} if inventory data is invalid
   * @throws {BusinessRuleError} if products don't exist
   */
  setAll(items: InventoryItem[]): void {
    this.validateInventoryItems(items);

    // Merge quantities with existing inventory
    const existingInventory = this.inventoryRepository.getAll();
    const inventoryMap = new Map<string, number>();

    // Add existing quantities
    existingInventory.forEach((item) => inventoryMap.set(item.name, item.quantity));

    // Merge with new quantities
    items.forEach((item) => {
      const currentQty = inventoryMap.get(item.name) || 0;
      inventoryMap.set(item.name, currentQty + item.quantity);
    });

    // Convert map back to array
    const mergedInventory = Array.from(inventoryMap.entries()).map(
      ([name, quantity]) => ({ name, quantity })
    );

    this.inventoryRepository.setAll(mergedInventory);
    logger.info(`InventoryService: Updated inventory with ${items.length} item(s)`);
  }

  /**
   * Replaces entire inventory without merging - exact replacement
   * @throws {ValidationError} if inventory data is invalid
   * @throws {BusinessRuleError} if products don't exist
   */
  replaceAll(items: InventoryItem[]): void {
    this.validateInventoryItems(items);

    this.inventoryRepository.setAll(items);
    logger.info(`InventoryService: Replaced inventory with ${items.length} item(s)`);
  }

  /**
   * Resets inventory to empty state
   */
  reset(): void {
    this.inventoryRepository.reset();
    logger.info('InventoryService: Inventory reset completed');
  }
}
