import { ProductService } from '../src/business/product.service';
import { ProductRepository } from '../src/data/repositories/product.repository';
import { ConflictError, ValidationError } from '../src/utils/AppError';

// Mock the repository
jest.mock('../src/data/repositories/product.repository');

describe('ProductService', () => {
  let productService: ProductService;
  let mockProductRepository: jest.Mocked<ProductRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
    mockProductRepository = new ProductRepository() as jest.Mocked<ProductRepository>;
    productService = new ProductService(mockProductRepository);
  });

  describe('getAll', () => {
    it('should return all products from repository', () => {
      const mockProducts = [
        { name: 'Product 1' },
        { name: 'Product 2' },
      ];
      mockProductRepository.getAll = jest.fn().mockReturnValue(mockProducts);

      const result = productService.getAll();

      expect(result).toEqual(mockProducts);
      expect(mockProductRepository.getAll).toHaveBeenCalledTimes(1);
    });

    it('should return empty array when no products exist', () => {
      mockProductRepository.getAll = jest.fn().mockReturnValue([]);

      const result = productService.getAll();

      expect(result).toEqual([]);
    });
  });

  describe('add', () => {
    it('should add a new product successfully', () => {
      const productName = 'New Product';
      mockProductRepository.exists = jest.fn().mockReturnValue(false);
      mockProductRepository.add = jest.fn().mockReturnValue({ name: productName });

      const result = productService.add(productName);

      expect(result.name).toBe(productName);
      expect(mockProductRepository.exists).toHaveBeenCalledWith(productName);
      expect(mockProductRepository.add).toHaveBeenCalledWith({ name: productName });
    });

    it('should throw ConflictError when product already exists', () => {
      const productName = 'Existing Product';
      mockProductRepository.exists = jest.fn().mockReturnValue(true);

      expect(() => productService.add(productName)).toThrow(ConflictError);
      expect(mockProductRepository.add).not.toHaveBeenCalled();
    });

    it('should throw ValidationError when product name is empty', () => {
      expect(() => productService.add('')).toThrow(ValidationError);
      expect(mockProductRepository.exists).not.toHaveBeenCalled();
    });

    it('should trim product name before validation', () => {
      const productName = '  Product  ';
      mockProductRepository.exists = jest.fn().mockReturnValue(false);
      mockProductRepository.add = jest.fn().mockReturnValue({ name: 'Product' });

      productService.add(productName);

      expect(mockProductRepository.exists).toHaveBeenCalledWith('Product');
      expect(mockProductRepository.add).toHaveBeenCalledWith({ name: 'Product' });
    });
  });
});
