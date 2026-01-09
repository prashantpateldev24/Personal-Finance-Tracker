import React, { useState, useEffect, useCallback } from 'react';
import { Table, Form, Row, Col, Button, Badge, Card } from 'react-bootstrap';
import { FaFilter, FaTrash, FaHistory, FaCalendarAlt, FaTag, FaDollarSign } from 'react-icons/fa';
import api from '../../services/api';
import { CATEGORIES } from '../../constants/categories';
import { LoadingSpinner, EmptyState, showSuccess, showError } from '../common';

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    type: '',
    startDate: '',
    endDate: ''
  });

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.type) params.append('type', filters.type);
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);

      const response = await api.get(`/transactions?${params.toString()}`);
      setTransactions(response.data.data || response.data);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch transactions';
      showError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await api.delete(`/transactions/${id}`);
        showSuccess('Transaction deleted successfully!');
        fetchTransactions();
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to delete transaction';
        showError(errorMessage);
      }
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      type: '',
      startDate: '',
      endDate: ''
    });
  };

  if (loading) {
    return <LoadingSpinner message="Loading transactions..." fullScreen />;
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0 fw-bold">
          <FaHistory className="me-2" style={{ color: '#667eea' }} />
          Transaction History
        </h3>
      </div>

      <Card className="mb-4 shadow-sm">
        <Card.Header className="bg-light">
          <h5 className="mb-0">
            <FaFilter className="me-2" />
            Filters
          </h5>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={3}>
              <Form.Group>
                <Form.Label>
                  <FaTag className="me-1" />
                  Category
                </Form.Label>
                <Form.Select
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                >
                  <option value="">All Categories</option>
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>
                  <FaDollarSign className="me-1" />
                  Type
                </Form.Label>
                <Form.Select
                  name="type"
                  value={filters.type}
                  onChange={handleFilterChange}
                >
                  <option value="">All Types</option>
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={2}>
              <Form.Group>
                <Form.Label>
                  <FaCalendarAlt className="me-1" />
                  Start Date
                </Form.Label>
                <Form.Control
                  type="date"
                  name="startDate"
                  value={filters.startDate}
                  onChange={handleFilterChange}
                />
              </Form.Group>
            </Col>
            <Col md={2}>
              <Form.Group>
                <Form.Label>
                  <FaCalendarAlt className="me-1" />
                  End Date
                </Form.Label>
                <Form.Control
                  type="date"
                  name="endDate"
                  value={filters.endDate}
                  onChange={handleFilterChange}
                />
              </Form.Group>
            </Col>
            <Col md={2} className="d-flex align-items-end">
              <Button variant="outline-secondary" onClick={clearFilters} className="w-100">
                Clear Filters
              </Button>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {transactions.length === 0 ? (
        <EmptyState
          title="No transactions found"
          message="Start adding transactions to see them here. You can filter by category, type, or date range."
          icon="inbox"
        />
      ) : (
        <Card className="shadow-sm border-0" style={{ borderRadius: '20px' }}>
          <Card.Header className="bg-white border-0 pb-0" style={{ borderRadius: '20px 20px 0 0' }}>
            <div className="d-flex justify-content-between align-items-center p-3">
              <h5 className="mb-0 fw-bold">
                <FaHistory className="me-2" style={{ color: '#667eea' }} />
                Transaction List
              </h5>
              <Badge bg="primary" className="px-3 py-2">
                {transactions.length} Transaction{transactions.length !== 1 ? 's' : ''}
              </Badge>
            </div>
          </Card.Header>
          <Card.Body className="p-0">
            <div 
              className="table-responsive" 
              style={{ 
                maxHeight: '600px', 
                overflowY: 'auto',
                overflowX: 'hidden'
              }}
            >
              <Table hover className="mb-0">
                <thead className="table-light" style={{ position: 'sticky', top: 0, zIndex: 10 }}>
                  <tr>
                    <th style={{ padding: '1rem' }}>Date</th>
                    <th style={{ padding: '1rem' }}>Type</th>
                    <th style={{ padding: '1rem' }}>Category</th>
                    <th style={{ padding: '1rem' }}>Description</th>
                    <th className="text-end" style={{ padding: '1rem' }}>Amount</th>
                    <th className="text-center" style={{ padding: '1rem' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map(transaction => (
                    <tr key={transaction._id} style={{ transition: 'background-color 0.2s ease' }}>
                      <td style={{ padding: '1rem' }}>
                        <FaCalendarAlt className="me-2 text-muted" />
                        {new Date(transaction.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <Badge bg={transaction.type === 'income' ? 'success' : 'danger'} className="px-3 py-2">
                          {transaction.type === 'income' ? 'Income' : 'Expense'}
                        </Badge>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <FaTag className="me-2 text-muted" />
                        {transaction.category}
                      </td>
                      <td style={{ padding: '1rem' }}>{transaction.description || <span className="text-muted">-</span>}</td>
                      <td className={`text-end fw-bold ${transaction.type === 'income' ? 'text-success' : 'text-danger'}`} style={{ padding: '1rem' }}>
                        {transaction.type === 'income' ? '+' : '-'}${parseFloat(transaction.amount).toFixed(2)}
                      </td>
                      <td className="text-center" style={{ padding: '1rem' }}>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDelete(transaction._id)}
                          style={{ borderRadius: '8px' }}
                        >
                          <FaTrash className="me-1" />
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default TransactionHistory;

