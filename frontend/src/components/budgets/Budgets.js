import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Table, InputGroup, Badge } from 'react-bootstrap';
import { FaWallet, FaPlus, FaTrash, FaDollarSign, FaTag, FaCalendarAlt } from 'react-icons/fa';
import api from '../../services/api';
import { CATEGORIES } from '../../constants/categories';
import { LoadingSpinner, EmptyState, showSuccess, showError } from '../common';

const Budgets = () => {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    category: '',
    amount: '',
    period: 'monthly'
  });

  useEffect(() => {
    fetchBudgets();
  }, []);

  const fetchBudgets = async () => {
    setLoading(true);
    try {
      const response = await api.get('/budgets');
      setBudgets(response.data.data || response.data);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch budgets';
      showError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await api.post('/budgets', {
        ...formData,
        amount: parseFloat(formData.amount)
      });
      showSuccess('Budget created successfully!');
      setFormData({
        category: '',
        amount: '',
        period: 'monthly'
      });
      fetchBudgets();
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to create budget';
      showError(errorMessage);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this budget?')) {
      try {
        await api.delete(`/budgets/${id}`);
        showSuccess('Budget deleted successfully!');
        fetchBudgets();
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to delete budget';
        showError(errorMessage);
      }
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading budgets..." fullScreen />;
  }

  return (
    <div style={{ 
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', 
      minHeight: '100vh', 
      padding: '2rem 0' 
    }}>
      <Container className="mb-5">
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold mb-2" style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            <FaWallet className="me-3" />
            Budgets
          </h1>
          <p className="text-muted fs-5">Manage your spending limits by category</p>
        </div>

      <Row className="g-4">
        <Col md={6}>
          <Card className="shadow-sm h-100">
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">
                <FaPlus className="me-2" />
                Create Budget
              </h5>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    <FaTag className="me-1" />
                    Category
                  </Form.Label>
                  <Form.Select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a category</option>
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    <FaDollarSign className="me-1" />
                    Amount
                  </Form.Label>
                  <InputGroup>
                    <InputGroup.Text>$</InputGroup.Text>
                    <Form.Control
                      type="number"
                      step="0.01"
                      min="0"
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      placeholder="0.00"
                      required
                    />
                  </InputGroup>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    <FaCalendarAlt className="me-1" />
                    Period
                  </Form.Label>
                  <Form.Select
                    name="period"
                    value={formData.period}
                    onChange={handleChange}
                    required
                  >
                    <option value="monthly">Monthly</option>
                    <option value="weekly">Weekly</option>
                  </Form.Select>
                </Form.Group>

                <Button variant="primary" type="submit" className="w-100" size="lg">
                  <FaPlus className="me-2" />
                  Create Budget
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="shadow-sm h-100">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">
                <FaWallet className="me-2 text-primary" />
                Your Budgets
              </h5>
            </Card.Header>
            <Card.Body>
              {budgets.length === 0 ? (
                <EmptyState
                  title="No budgets set"
                  message="Create a budget to track your spending by category."
                  icon="plus"
                  action={() => document.querySelector('input[name="category"]')?.focus()}
                  actionLabel="Create Budget"
                />
              ) : (
                <div className="table-responsive">
                  <Table hover className="mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Category</th>
                        <th className="text-end">Budget</th>
                        <th className="text-end">Spent</th>
                        <th className="text-end">Remaining</th>
                        <th>Period</th>
                        <th className="text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {budgets.map(budget => (
                        <tr key={budget._id}>
                          <td>
                            <FaTag className="me-2 text-muted" />
                            {budget.category}
                          </td>
                          <td className="text-end fw-semibold">${(budget.amount || 0).toFixed(2)}</td>
                          <td className={`text-end fw-semibold ${(budget.actualSpending || 0) > (budget.amount || 0) ? 'text-danger' : ''}`}>
                            ${(budget.actualSpending || 0).toFixed(2)}
                          </td>
                          <td className={`text-end fw-bold ${(budget.remaining || 0) < 0 ? 'text-danger' : 'text-success'}`}>
                            ${(budget.remaining || 0).toFixed(2)}
                          </td>
                          <td>
                            <Badge bg="info">{budget.period}</Badge>
                          </td>
                          <td className="text-center">
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleDelete(budget._id)}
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
              )}
            </Card.Body>
          </Card>
        </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Budgets;

