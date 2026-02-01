import { useState, useCallback } from 'react';
import axios from 'axios';
import { InventoryItem } from '../types';

const API_URL = 'http://localhost:3001';

interface UseInventoryReturn {
  inventory: InventoryItem[];
  loading: boolean;
  error: string | null;
  fetchInventory: () => Promise<void>;
  updateInventory: (items: InventoryItem[]) => Promise<boolean>;
  replaceInventory: (items: InventoryItem[]) => Promise<boolean>;
  resetInventory: () => Promise<boolean>;
}

/**
 * Custom Hook for Inventory Management
 * Encapsulates all inventory-related business logic
 * Handles complex operations like quantity merging
 */
export const useInventory = (): UseInventoryReturn => {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetches current inventory from API
   */
  const fetchInventory = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_URL}/inventory`);
      setInventory(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to fetch inventory');
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Updates inventory with new items
   * Server handles merging logic for existing items
   */
  const updateInventory = useCallback(async (items: InventoryItem[]): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${API_URL}/inventory`, items);
      setInventory(response.data);
      return true;
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || 'Failed to update inventory';
      setError(errorMessage);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Replaces entire inventory with new items
   * Server overwrites existing inventory completely (no merge)
   */
  const replaceInventory = useCallback(async (items: InventoryItem[]): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.put(`${API_URL}/inventory/replace`, items);
      setInventory(response.data);
      return true;
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || 'Failed to replace inventory';
      setError(errorMessage);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Resets entire inventory to empty state
   */
  const resetInventory = useCallback(async (): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${API_URL}/inventory/reset`);
      setInventory(response.data);
      return true;
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to reset inventory');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    inventory,
    loading,
    error,
    fetchInventory,
    updateInventory,
    replaceInventory,
    resetInventory,
  };
};
