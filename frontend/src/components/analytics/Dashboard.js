import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { 
  FaChartPie, 
  FaExclamationTriangle, 
  FaArrowUp, 
  FaArrowDown, 
  FaWallet, 
  FaDollarSign,
  FaChartLine,
  FaPiggyBank
} from 'react-icons/fa';
import api from '../../services/api';
import { LoadingSpinner, EmptyState, showError } from '../common';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const [budgetStatus, setBudgetStatus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [summaryRes, categoryRes, budgetRes] = await Promise.all([
        api.get('/analytics/summary'),
        api.get('/analytics/by-category?type=expense'),
        api.get('/analytics/budget-status')
      ]);

      setSummary(summaryRes.data.data || summaryRes.data);
      setCategoryData(categoryRes.data.data || categoryRes.data);
      setBudgetStatus(budgetRes.data.data || budgetRes.data);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch dashboard data';
      showError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const pieData = {
    labels: categoryData.map(item => item._id),
    datasets: [
      {
        label: 'Expenses by Category',
        data: categoryData.map(item => item.total),
        backgroundColor: [
          'rgba(255, 99, 132, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 206, 86, 0.8)',
          'rgba(75, 192, 192, 0.8)',
          'rgba(153, 102, 255, 0.8)',
          'rgba(255, 159, 64, 0.8)',
          'rgba(199, 199, 199, 0.8)',
          'rgba(83, 102, 255, 0.8)'
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)',
          'rgba(199, 199, 199, 1)',
          'rgba(83, 102, 255, 1)'
        ],
        borderWidth: 2
      }
    ]
  };

  const formatCurrency = (value) => {
    if (value === null || value === undefined) return '0.00';
    return parseFloat(value).toFixed(2);
  };

  if (loading) {
    return <LoadingSpinner message="Loading dashboard..." fullScreen />;
  }

  return (
    <div style={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', minHeight: '100vh', padding: '2rem 0' }}>
      <Container className="mb-5">
        {/* Header Section */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold mb-2" style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            <FaChartLine className="me-3" />
            Financial Dashboard
          </h1>
          <p className="text-muted fs-5">Track your finances at a glance</p>
        </div>
      
        {/* Stats Cards with Gradient Backgrounds */}
        <Row className="mb-5 g-4">
          <Col md={6} lg={3}>
            <Card className="border-0 shadow-lg h-100" style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '20px',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <Card.Body className="text-white p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <p className="mb-1 opacity-75 small">Total Income</p>
                    <h2 className="mb-0 fw-bold">${formatCurrency(summary?.totalIncome)}</h2>
                  </div>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '15px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <FaArrowUp size={28} />
                  </div>
                </div>
                <div className="d-flex align-items-center mt-3">
                  <Badge bg="light" text="dark" className="px-3 py-2">
                    <FaDollarSign className="me-1" />
                    Income
                  </Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={3}>
            <Card className="border-0 shadow-lg h-100" style={{
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              borderRadius: '20px',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <Card.Body className="text-white p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <p className="mb-1 opacity-75 small">Total Expenses</p>
                    <h2 className="mb-0 fw-bold">${formatCurrency(summary?.totalExpenses)}</h2>
                  </div>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '15px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <FaArrowDown size={28} />
                  </div>
                </div>
                <div className="d-flex align-items-center mt-3">
                  <Badge bg="light" text="dark" className="px-3 py-2">
                    <FaChartPie className="me-1" />
                    Expenses
                  </Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={3}>
            <Card className="border-0 shadow-lg h-100" style={{
              background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
              borderRadius: '20px',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <Card.Body className="text-white p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <p className="mb-1 opacity-75 small">Savings</p>
                    <h2 className={`mb-0 fw-bold ${(summary?.savings || 0) >= 0 ? '' : 'text-warning'}`}>
                      ${formatCurrency(summary?.savings)}
                    </h2>
                  </div>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '15px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <FaPiggyBank size={28} />
                  </div>
                </div>
                <div className="d-flex align-items-center mt-3">
                  <Badge bg="light" text="dark" className="px-3 py-2">
                    <FaWallet className="me-1" />
                    Savings
                  </Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={3}>
            <Card className="border-0 shadow-lg h-100" style={{
              background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
              borderRadius: '20px',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <Card.Body className="text-white p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <p className="mb-1 opacity-75 small">Balance</p>
                    <h2 className={`mb-0 fw-bold ${(summary?.balance || 0) >= 0 ? '' : 'text-warning'}`}>
                      ${formatCurrency(summary?.balance)}
                    </h2>
                  </div>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '15px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <FaDollarSign size={28} />
                  </div>
                </div>
                <div className="d-flex align-items-center mt-3">
                  <Badge bg="light" text="dark" className="px-3 py-2">
                    <FaWallet className="me-1" />
                    Balance
                  </Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Charts Section */}
        <Row className="g-4">
          <Col lg={5}>
            <Card className="border-0 shadow-lg h-100" style={{ borderRadius: '20px' }}>
              <Card.Header className="bg-white border-0 pb-0" style={{ borderRadius: '20px 20px 0 0' }}>
                <div className="d-flex align-items-center justify-content-between p-3">
                  <h4 className="mb-0 fw-bold">
                    <FaChartPie className="me-2" style={{ color: '#667eea' }} />
                    Expenses by Category
                  </h4>
                </div>
              </Card.Header>
              <Card.Body className="p-4">
                {categoryData.length > 0 ? (
                  <div style={{ position: 'relative', width: '100%', height: '300px' }}>
                    <Doughnut 
                      data={pieData}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        cutout: '60%',
                        plugins: {
                          legend: {
                            position: 'bottom',
                            labels: {
                              padding: 15,
                              usePointStyle: true,
                              font: {
                                size: 12,
                                weight: 'bold'
                              }
                            }
                          },
                          tooltip: {
                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                            padding: 15,
                            titleFont: {
                              size: 14,
                              weight: 'bold'
                            },
                            bodyFont: {
                              size: 13
                            },
                            callbacks: {
                              label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${label}: $${value.toFixed(2)} (${percentage}%)`;
                              }
                            }
                          }
                        }
                      }}
                    />
                  </div>
                ) : (
                  <EmptyState
                    title="No expense data"
                    message="Start adding expenses to see your spending breakdown by category."
                    icon="chart"
                  />
                )}
              </Card.Body>
            </Card>
          </Col>

          <Col lg={7}>
            <Card className="border-0 shadow-lg h-100" style={{ borderRadius: '20px' }}>
              <Card.Header className="bg-white border-0 pb-0" style={{ borderRadius: '20px 20px 0 0' }}>
                <div className="d-flex align-items-center justify-content-between p-3">
                  <h4 className="mb-0 fw-bold">
                    <FaExclamationTriangle className="me-2" style={{ color: '#f5576c' }} />
                    Budget Status
                  </h4>
                  <Badge bg="primary" className="px-3 py-2">
                    {budgetStatus.length} Budget{budgetStatus.length !== 1 ? 's' : ''}
                  </Badge>
                </div>
              </Card.Header>
              <Card.Body style={{ maxHeight: '400px', overflowY: 'auto', padding: '1.5rem' }}>
                {budgetStatus.length > 0 ? (
                  <div>
                    {budgetStatus.map((budget, index) => (
                      <div 
                        key={index} 
                        className="mb-4 pb-4" 
                        style={{ 
                          borderBottom: index < budgetStatus.length - 1 ? '2px solid #f0f0f0' : 'none',
                          paddingBottom: '1.5rem'
                        }}
                      >
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <div className="d-flex align-items-center">
                            <div style={{
                              width: '45px',
                              height: '45px',
                              borderRadius: '12px',
                              background: budget.isOverBudget 
                                ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
                                : budget.isNearLimit
                                ? 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
                                : 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              marginRight: '12px'
                            }}>
                              <FaWallet size={20} className="text-white" />
                            </div>
                            <div>
                              <h5 className="mb-0 fw-bold">{budget.category}</h5>
                              <small className="text-muted">Budget Period</small>
                            </div>
                          </div>
                          <Badge 
                            className="px-3 py-2 fs-6"
                            style={{
                              background: budget.isOverBudget 
                                ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
                                : budget.isNearLimit
                                ? 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
                                : 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
                              border: 'none',
                              color: budget.isOverBudget || budget.isNearLimit ? '#fff' : '#333'
                            }}
                          >
                            ${budget.spent.toFixed(2)} / ${budget.budgetAmount.toFixed(2)}
                          </Badge>
                        </div>
                        <div className="progress mb-2" style={{ height: '30px', borderRadius: '15px', overflow: 'hidden' }}>
                          <div
                            className={`progress-bar fw-bold d-flex align-items-center justify-content-center ${
                              budget.isOverBudget
                                ? 'bg-danger'
                                : budget.isNearLimit
                                ? 'bg-warning'
                                : 'bg-success'
                            }`}
                            role="progressbar"
                            style={{ 
                              width: `${Math.min(budget.percentage, 100)}%`,
                              background: budget.isOverBudget 
                                ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
                                : budget.isNearLimit
                                ? 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
                                : 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
                              transition: 'width 0.6s ease'
                            }}
                            aria-valuenow={budget.percentage}
                            aria-valuemin="0"
                            aria-valuemax="100"
                          >
                            <span className="text-white fw-bold">{budget.percentage.toFixed(0)}%</span>
                          </div>
                        </div>
                        <div className="mt-2">
                          {budget.isOverBudget && (
                            <div className="d-flex align-items-center">
                              <FaExclamationTriangle className="me-2 text-danger" />
                              <small className="text-danger fw-semibold">
                                Over budget by ${Math.abs(budget.remaining).toFixed(2)}
                              </small>
                            </div>
                          )}
                          {budget.isNearLimit && !budget.isOverBudget && (
                            <div className="d-flex align-items-center">
                              <FaExclamationTriangle className="me-2 text-warning" />
                              <small className="text-warning fw-semibold">
                                Near budget limit - ${budget.remaining.toFixed(2)} remaining
                              </small>
                            </div>
                          )}
                          {!budget.isOverBudget && !budget.isNearLimit && (
                            <div className="d-flex align-items-center">
                              <FaWallet className="me-2 text-success" />
                              <small className="text-success fw-semibold">
                                ${budget.remaining.toFixed(2)} remaining
                              </small>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    title="No budgets set"
                    message="Create budgets for different categories to track your spending."
                    icon="chart"
                  />
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Dashboard;

