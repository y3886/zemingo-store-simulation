import { inventory } from '../db-context';
import { InventoryItem } from '../../shared/types';

/**
 * Inventory Repository - Data Access Layer
 * Manages inventory data persistence (currently in-memory)
 * Designed to be easily swapped with a real database implementation
 */
export class InventoryRepository {
  /**
   * Retrieves all inventory items
   */
  getAll(): InventoryItem[] {
    return inventory;
  }

  /**
   * Replaces entire inventory with new items
   */
  setAll(items: InventoryItem[]): void {
    inventory.length = 0;
    inventory.push(...items);
  }

  /**
   * Clears all inventory
   */
  reset(): void {
    inventory.length = 0;
  }
}
