import { useState, useCallback } from 'react';
import axios from 'axios';
import { Product } from '../types';

const API_URL = 'http://localhost:3001';

interface UseProductsReturn {
  products: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  addProduct: (name: string) => Promise<boolean>;
}

/**
 * Custom Hook for Product Management
 * Encapsulates all product-related business logic
 * Demonstrates separation of concerns: UI components remain "dumb"
 */
export const useProducts = (): UseProductsReturn => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetches all products from API
   */
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_URL}/product/all`);
      setProducts(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Adds a new product
   * @returns true if successful, false otherwise
   */
  const addProduct = useCallback(async (name: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.put(`${API_URL}/product`, { name });
      setProducts(response.data);
      return true;
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || 'Failed to add product';
      setError(errorMessage);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    products,
    loading,
    error,
    fetchProducts,
    addProduct,
  };
};
