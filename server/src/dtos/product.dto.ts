// Data Transfer Objects (DTOs) for Products
// Ensures consistent API responses and decouples internal models from external contracts

import { Product } from '../shared/types';

export class ProductDTO {
  name: string;

  constructor(product: Product) {
    this.name = product.name;
  }

  // Static method to convert array of products
  static fromArray(products: Product[]): ProductDTO[] {
    return products.map(p => new ProductDTO(p));
  }
}
