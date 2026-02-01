// סכמות Zod לוולידציה משותפת
import { z } from 'zod';

export const ProductSchema = z.object({
  name: z.string().min(1, 'name is missing'),
});

export const InventoryItemSchema = z.object({
  name: z.string().min(1, 'name is missing'),
  quantity: z.number().int().min(1, 'quantity must be positive'),
});

export const InventoryListSchema = z.array(InventoryItemSchema);
