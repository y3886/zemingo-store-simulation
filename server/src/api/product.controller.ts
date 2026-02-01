import { Router, Request, Response } from 'express';
import { ProductService } from '../business/product.service';
import { ProductSchema } from '../shared/schemas';
import { ProductDTO } from '../dtos/product.dto';
import { asyncHandler } from '../middlewares/errorHandler';

/**
 * Product Controller - HTTP Layer
 * Handles HTTP requests/responses only, delegates business logic to Service
 * Uses DTOs to control API contract
 */
export class ProductController {
  public router: Router;

  constructor(private productService: ProductService) {
    this.router = Router();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.get('/all', asyncHandler(this.getAllProducts.bind(this)));
    this.router.put('/', asyncHandler(this.addProduct.bind(this)));
  }

  /**
   * GET /api/products/all
   * Returns all products using DTO
   */
  private getAllProducts(req: Request, res: Response): void {
    const products = this.productService.getAll();
    const dtos = ProductDTO.fromArray(products);
    res.json(dtos);
  }

  /**
   * PUT /api/products
   * Adds a new product with validation
   */
  private addProduct(req: Request, res: Response): void {
    // Zod validation
    const parse = ProductSchema.safeParse(req.body);
    if (!parse.success) {
      res.status(400).json({ error: 'Invalid product, name is missing or invalid' });
      return;
    }

    // Delegate to service (errors are caught by asyncHandler)
    this.productService.add(parse.data.name);
    
    // Return updated list
    const products = this.productService.getAll();
    const dtos = ProductDTO.fromArray(products);
    res.json(dtos);
  }
}

// Export factory function for backward compatibility
export default (productService: ProductService) => {
  const controller = new ProductController(productService);
  return controller.router;
};

