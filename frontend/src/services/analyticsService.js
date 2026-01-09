import api from './api';

/**
 * Analytics Service - Handles all analytics-related API calls
 */
class AnalyticsService {
  /**
   * Get financial summary
   * @param {object} [options] - Query options
   * @param {string} [options.startDate] - Start date
   * @param {string} [options.endDate] - End date
   * @returns {Promise<object>} Financial summary
   */
  async getSummary(options = {}) {
    const params = new URLSearchParams();
    if (options.startDate) params.append('startDate', options.startDate);
    if (options.endDate) params.append('endDate', options.endDate);

    const response = await api.get(`/analytics/summary?${params.toString()}`);
    return response.data.data || response.data;
  }

  /**
   * Get spending breakdown by category
   * @param {object} [options] - Query options
   * @param {'income'|'expense'} [options.type] - Transaction type
   * @param {string} [options.startDate] - Start date
   * @param {string} [options.endDate] - End date
   * @returns {Promise<Array>} Category breakdown array
   */
  async getByCategory(options = {}) {
    const params = new URLSearchParams();
    if (options.type) params.append('type', options.type);
    if (options.startDate) params.append('startDate', options.startDate);
    if (options.endDate) params.append('endDate', options.endDate);

    const response = await api.get(`/analytics/by-category?${params.toString()}`);
    return response.data.data || response.data;
  }

  /**
   * Get spending trends over time
   * @param {object} [options] - Query options
   * @param {'day'|'week'|'month'} [options.period='month'] - Time period
   * @returns {Promise<Array>} Trends array
   */
  async getTrends(options = {}) {
    const params = new URLSearchParams();
    if (options.period) params.append('period', options.period);

    const response = await api.get(`/analytics/trends?${params.toString()}`);
    return response.data.data || response.data;
  }

  /**
   * Get budget status
   * @returns {Promise<Array>} Budget status array
   */
  async getBudgetStatus() {
    const response = await api.get('/analytics/budget-status');
    return response.data.data || response.data;
  }
}

export default new AnalyticsService();

