import { Router, Request, Response } from 'express';
import { InventoryService } from '../business/inventory.service';
import { InventoryListSchema } from '../shared/schemas';
import { InventoryItemDTO } from '../dtos/inventory.dto';
import { asyncHandler } from '../middlewares/errorHandler';

/**
 * Inventory Controller - HTTP Layer
 * Handles HTTP requests/responses only, delegates business logic to Service
 * Uses DTOs to add computed fields like 'status'
 */
export class InventoryController {
  public router: Router;

  constructor(private inventoryService: InventoryService) {
    this.router = Router();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.get('/', asyncHandler(this.getAllInventory.bind(this)));
    this.router.post('/', asyncHandler(this.updateInventory.bind(this)));
    this.router.put('/replace', asyncHandler(this.replaceInventory.bind(this)));
    this.router.post('/reset', asyncHandler(this.resetInventory.bind(this)));
  }

  /**
   * GET /api/inventory
   * Returns all inventory items with computed status field
   */
  private getAllInventory(req: Request, res: Response): void {
    const inventory = this.inventoryService.getAll();
    const dtos = InventoryItemDTO.fromArray(inventory);
    res.json(dtos);
  }

  /**
   * POST /api/inventory
   * Updates inventory with business rule validation
   * Uses MERGE logic - adds quantities to existing inventory
   */
  private updateInventory(req: Request, res: Response): void {
    // Zod validation
    const parse = InventoryListSchema.safeParse(req.body);
    if (!parse.success) {
      res.status(400).json({
        error: 'Some of the inventory items are missing attribute: "name" or "quantity"',
      });
      return;
    }

    // Delegate to service (errors are caught by asyncHandler)
    this.inventoryService.setAll(parse.data);

    // Return updated inventory
    const inventory = this.inventoryService.getAll();
    const dtos = InventoryItemDTO.fromArray(inventory);
    res.json(dtos);
  }

  /**
   * PUT /api/inventory/replace
   * Replaces entire inventory with new items
   * Uses REPLACE logic - overwrites existing inventory completely
   */
  private replaceInventory(req: Request, res: Response): void {
    // Zod validation
    const parse = InventoryListSchema.safeParse(req.body);
    if (!parse.success) {
      res.status(400).json({
        error: 'Some of the inventory items are missing attribute: "name" or "quantity"',
      });
      return;
    }

    // Delegate to service (errors are caught by asyncHandler)
    this.inventoryService.replaceAll(parse.data);

    // Return updated inventory
    const inventory = this.inventoryService.getAll();
    const dtos = InventoryItemDTO.fromArray(inventory);
    res.json(dtos);
  }

  /**
   * POST /api/inventory/reset
   * Resets inventory to empty state
   */
  private resetInventory(req: Request, res: Response): void {
    this.inventoryService.reset();
    res.json([]);
  }
}

// Export factory function for backward compatibility
export default (inventoryService: InventoryService) => {
  const controller = new InventoryController(inventoryService);
  return controller.router;
};

