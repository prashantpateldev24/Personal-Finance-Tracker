import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

/**
 * Custom hook for managing transactions
 * @returns {object} Transactions state and operations
 */
export const useTransactions = (initialFilters = {}) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(initialFilters);

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.type) params.append('type', filters.type);
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);

      const response = await api.get(`/transactions?${params.toString()}`);
      setTransactions(response.data.data || response.data);
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to fetch transactions';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const addTransaction = useCallback(async (transactionData) => {
    try {
      const response = await api.post('/transactions', transactionData);
      const newTransaction = response.data.data || response.data;
      setTransactions(prev => [newTransaction, ...prev]);
      return newTransaction;
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to add transaction';
      throw new Error(errorMessage);
    }
  }, []);

  const updateTransaction = useCallback(async (id, updateData) => {
    try {
      const response = await api.put(`/transactions/${id}`, updateData);
      const updatedTransaction = response.data.data || response.data;
      setTransactions(prev =>
        prev.map(t => t._id === id ? updatedTransaction : t)
      );
      return updatedTransaction;
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to update transaction';
      throw new Error(errorMessage);
    }
  }, []);

  const deleteTransaction = useCallback(async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      setTransactions(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to delete transaction';
      throw new Error(errorMessage);
    }
  }, []);

  return {
    transactions,
    loading,
    error,
    filters,
    setFilters,
    fetchTransactions,
    addTransaction,
    updateTransaction,
    deleteTransaction
  };
};

