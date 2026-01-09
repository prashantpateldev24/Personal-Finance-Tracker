import api from './api';

/**
 * Transaction Service - Handles all transaction-related API calls
 */
class TransactionService {
  /**
   * Get all transactions with optional filters
   * @param {object} filters - Filter options
   * @param {string} [filters.category] - Category filter
   * @param {'income'|'expense'} [filters.type] - Type filter
   * @param {string} [filters.startDate] - Start date filter
   * @param {string} [filters.endDate] - End date filter
   * @returns {Promise<Array>} Array of transactions
   */
  async getAll(filters = {}) {
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.type) params.append('type', filters.type);
    if (filters.startDate) params.append('startDate', filters.startDate);
    if (filters.endDate) params.append('endDate', filters.endDate);

    const response = await api.get(`/transactions?${params.toString()}`);
    return response.data.data || response.data;
  }

  /**
   * Get transaction by ID
   * @param {string} id - Transaction ID
   * @returns {Promise<object>} Transaction object
   */
  async getById(id) {
    const response = await api.get(`/transactions/${id}`);
    return response.data.data || response.data;
  }

  /**
   * Create a new transaction
   * @param {object} transactionData - Transaction data
   * @param {number} transactionData.amount - Transaction amount
   * @param {string} transactionData.category - Transaction category
   * @param {'income'|'expense'} transactionData.type - Transaction type
   * @param {string} [transactionData.description] - Transaction description
   * @param {Date|string} [transactionData.date] - Transaction date
   * @returns {Promise<object>} Created transaction
   */
  async create(transactionData) {
    const response = await api.post('/transactions', transactionData);
    return response.data.data || response.data;
  }

  /**
   * Update a transaction
   * @param {string} id - Transaction ID
   * @param {object} updateData - Data to update
   * @returns {Promise<object>} Updated transaction
   */
  async update(id, updateData) {
    const response = await api.put(`/transactions/${id}`, updateData);
    return response.data.data || response.data;
  }

  /**
   * Delete a transaction
   * @param {string} id - Transaction ID
   * @returns {Promise<void>}
   */
  async delete(id) {
    await api.delete(`/transactions/${id}`);
  }
}

export default new TransactionService();

