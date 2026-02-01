// Data Transfer Objects (DTOs) for Inventory
// Ensures consistent API responses per requirements

import { InventoryItem } from '../shared/types';

export class InventoryItemDTO {
  name: string;
  quantity: number;

  constructor(item: InventoryItem) {
    this.name = item.name;
    this.quantity = item.quantity;
  }

  // Static method to convert array
  static fromArray(items: InventoryItem[]): InventoryItemDTO[] {
    return items.map(item => new InventoryItemDTO(item));
  }
}
