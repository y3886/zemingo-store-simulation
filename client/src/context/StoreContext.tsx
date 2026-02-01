import React, { createContext, useContext, ReactNode } from 'react';
import { useProducts } from '../hooks/useProducts';
import { useInventory } from '../hooks/useInventory';

interface Product {
  name: string;
}

interface InventoryItem {
  name: string;
  quantity: number;
}

interface StoreContextValue {
  // Products
  products: Product[];
  productsLoading: boolean;
  productsError: string | null;
  fetchProducts: () => Promise<void>;
  addProduct: (name: string) => Promise<boolean>;
  
  // Inventory
  inventory: InventoryItem[];
  inventoryLoading: boolean;
  inventoryError: string | null;
  fetchInventory: () => Promise<void>;
  updateInventory: (items: InventoryItem[]) => Promise<boolean>;
  replaceInventory: (items: InventoryItem[]) => Promise<boolean>;
  resetInventory: () => Promise<boolean>;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

/**
 * Store Context Provider
 * Centralized state management for the entire application
 * Prevents prop drilling and provides global access to store data
 */
export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const {
    products,
    loading: productsLoading,
    error: productsError,
    fetchProducts,
    addProduct,
  } = useProducts();

  const {
    inventory,
    loading: inventoryLoading,
    error: inventoryError,
    fetchInventory,
    updateInventory,
    replaceInventory,
    resetInventory,
  } = useInventory();

  const value: StoreContextValue = {
    products,
    productsLoading,
    productsError,
    fetchProducts,
    addProduct,
    inventory,
    inventoryLoading,
    inventoryError,
    fetchInventory,
    updateInventory,
    replaceInventory,
    resetInventory,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

/**
 * Custom hook to access store context
 * Throws error if used outside of StoreProvider
 */
export const useStore = (): StoreContextValue => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
