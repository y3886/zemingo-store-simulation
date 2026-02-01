import { InventoryService } from '../src/business/inventory.service';
import { InventoryRepository } from '../src/data/repositories/inventory.repository';
import { ProductRepository } from '../src/data/repositories/product.repository';
import { BusinessRuleError, ValidationError } from '../src/utils/AppError';

// Mock the repositories
jest.mock('../src/data/repositories/inventory.repository');
jest.mock('../src/data/repositories/product.repository');

describe('InventoryService', () => {
  let inventoryService: InventoryService;
  let mockInventoryRepository: jest.Mocked<InventoryRepository>;
  let mockProductRepository: jest.Mocked<ProductRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
    mockInventoryRepository = new InventoryRepository() as jest.Mocked<InventoryRepository>;
    mockProductRepository = new ProductRepository() as jest.Mocked<ProductRepository>;
    inventoryService = new InventoryService(mockInventoryRepository, mockProductRepository);
  });

  describe('getAll', () => {
    it('should return all inventory items from repository', () => {
      const mockInventory = [
        { name: 'Product 1', quantity: 5 },
        { name: 'Product 2', quantity: 10 },
      ];
      mockInventoryRepository.getAll = jest.fn().mockReturnValue(mockInventory);

      const result = inventoryService.getAll();

      expect(result).toEqual(mockInventory);
      expect(mockInventoryRepository.getAll).toHaveBeenCalledTimes(1);
    });

    it('should return empty array when no inventory items exist', () => {
      mockInventoryRepository.getAll = jest.fn().mockReturnValue([]);

      const result = inventoryService.getAll();

      expect(result).toEqual([]);
    });
  });

  describe('setAll', () => {
    it('should set inventory items successfully when all products exist', () => {
      const inventoryItems = [
        { name: 'Product 1', quantity: 5 },
        { name: 'Product 2', quantity: 10 },
      ];
      mockProductRepository.getAll = jest.fn().mockReturnValue([
        { name: 'Product 1' },
        { name: 'Product 2' },
      ]);
      mockInventoryRepository.getAll = jest.fn().mockReturnValue([]);
      mockInventoryRepository.setAll = jest.fn();

      expect(() => inventoryService.setAll(inventoryItems)).not.toThrow();
      expect(mockProductRepository.getAll).toHaveBeenCalledTimes(1);
      expect(mockInventoryRepository.setAll).toHaveBeenCalled();
    });

    it('should throw BusinessRuleError when a product does not exist', () => {
      const inventoryItems = [
        { name: 'Existing Product', quantity: 5 },
        { name: 'Non-existent Product', quantity: 10 },
      ];
      mockProductRepository.getAll = jest.fn().mockReturnValue([
        { name: 'Existing Product' },
      ]);
      mockInventoryRepository.getAll = jest.fn().mockReturnValue([]);

      expect(() => inventoryService.setAll(inventoryItems)).toThrow(BusinessRuleError);
      expect(mockInventoryRepository.setAll).not.toHaveBeenCalled();
    });

    it('should throw ValidationError when inventory is not an array', () => {
      expect(() => inventoryService.setAll(null as any)).toThrow(ValidationError);
      expect(() => inventoryService.setAll('not an array' as any)).toThrow(ValidationError);
    });

    it('should merge quantities when product already exists in inventory', () => {
      const existingInventory = [{ name: 'Product 1', quantity: 5 }];
      const newItems = [{ name: 'Product 1', quantity: 10 }];
      
      mockProductRepository.getAll = jest.fn().mockReturnValue([{ name: 'Product 1' }]);
      mockInventoryRepository.getAll = jest.fn().mockReturnValue(existingInventory);
      mockInventoryRepository.setAll = jest.fn();

      inventoryService.setAll(newItems);

      // Should merge: 5 + 10 = 15
      expect(mockInventoryRepository.setAll).toHaveBeenCalledWith([
        { name: 'Product 1', quantity: 15 },
      ]);
    });
  });

  describe('reset', () => {
    it('should reset inventory successfully', () => {
      mockInventoryRepository.reset = jest.fn();

      expect(() => inventoryService.reset()).not.toThrow();
      expect(mockInventoryRepository.reset).toHaveBeenCalledTimes(1);
    });
  });
});
