import React, { useState, useEffect, useCallback } from 'react';
import { Container, Row, Col, Card, Form, Badge } from 'react-bootstrap';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title
} from 'chart.js';
import { FaChartBar, FaChartPie } from 'react-icons/fa';
import api from '../../services/api';
import { LoadingSpinner, EmptyState, showError } from '../common';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title
);

const Analytics = () => {
  const [categoryData, setCategoryData] = useState([]);
  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('month');

  const fetchAnalytics = useCallback(async () => {
    setLoading(true);
    try {
      const [categoryRes, trendsRes] = await Promise.all([
        api.get('/analytics/by-category?type=expense'),
        api.get(`/analytics/trends?period=${period}`)
      ]);

      setCategoryData(categoryRes.data.data || categoryRes.data);
      setTrends(trendsRes.data.data || trendsRes.data);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch analytics';
      showError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [period]);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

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

  // Process trends data
  const processTrends = () => {
    const incomeData = {};
    const expenseData = {};

    trends.forEach(item => {
      const period = item._id.period;
      if (item._id.type === 'income') {
        incomeData[period] = item.total;
      } else {
        expenseData[period] = item.total;
      }
    });

    const allPeriods = [...new Set(trends.map(t => t._id.period))].sort();

    return {
      labels: allPeriods,
      datasets: [
        {
          label: 'Income',
          data: allPeriods.map(p => incomeData[p] || 0),
          backgroundColor: '#4BC0C0',
          borderColor: '#4BC0C0'
        },
        {
          label: 'Expenses',
          data: allPeriods.map(p => expenseData[p] || 0),
          backgroundColor: '#FF6384',
          borderColor: '#FF6384'
        }
      ]
    };
  };

  const barData = processTrends();

  if (loading) {
    return <LoadingSpinner message="Loading analytics..." fullScreen />;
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
            <FaChartBar className="me-3" />
            Analytics & Reports
          </h1>
          <p className="text-muted fs-5">Deep insights into your financial data</p>
        </div>

        <Row className="mb-4 g-4">
          <Col md={12}>
            <Card className="border-0 shadow-lg" style={{ borderRadius: '20px' }}>
              <Card.Header className="bg-white border-0 pb-0" style={{ borderRadius: '20px 20px 0 0' }}>
                <div className="d-flex justify-content-between align-items-center p-3">
                  <h4 className="mb-0 fw-bold">
                    <FaChartBar className="me-2" style={{ color: '#667eea' }} />
                    Spending Trends
                  </h4>
                  <Form.Select
                    style={{ 
                      width: 'auto',
                      borderRadius: '12px',
                      border: '2px solid #e9ecef',
                      padding: '8px 16px'
                    }}
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                  >
                    <option value="day">Daily</option>
                    <option value="week">Weekly</option>
                    <option value="month">Monthly</option>
                  </Form.Select>
                </div>
              </Card.Header>
              <Card.Body className="p-4">
                {barData.labels.length > 0 ? (
                  <div style={{ height: '400px' }}>
                    <Bar
                      data={barData}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                          legend: {
                            position: 'top',
                            labels: {
                              font: {
                                size: 14,
                                weight: 'bold'
                              },
                              padding: 20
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
                            }
                          }
                        },
                        scales: {
                          y: {
                            beginAtZero: true,
                            ticks: {
                              callback: function(value) {
                                return '$' + value.toFixed(2);
                              }
                            }
                          }
                        }
                      }}
                    />
                  </div>
                ) : (
                  <EmptyState
                    title="No trend data available"
                    message="Start adding transactions to see spending trends."
                    icon="chart"
                  />
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="g-4">
          <Col md={6}>
            <Card className="border-0 shadow-lg h-100" style={{ borderRadius: '20px' }}>
              <Card.Header className="bg-white border-0 pb-0" style={{ borderRadius: '20px 20px 0 0' }}>
                <h4 className="mb-0 fw-bold p-3">
                  <FaChartPie className="me-2" style={{ color: '#f5576c' }} />
                  Expenses by Category
                </h4>
              </Card.Header>
              <Card.Body className="p-4">
                {categoryData.length > 0 ? (
                  <div style={{ height: '350px' }}>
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
                    title="No category data"
                    message="Start adding expenses to see category breakdown."
                    icon="chart"
                  />
                )}
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="border-0 shadow-lg h-100" style={{ borderRadius: '20px' }}>
              <Card.Header className="bg-white border-0 pb-0" style={{ borderRadius: '20px 20px 0 0' }}>
                <h4 className="mb-0 fw-bold p-3">
                  <FaChartBar className="me-2" style={{ color: '#4facfe' }} />
                  Category Breakdown
                </h4>
              </Card.Header>
              <Card.Body style={{ maxHeight: '400px', overflowY: 'auto', padding: '1.5rem' }}>
                {categoryData.length > 0 ? (
                  <div>
                    {categoryData.map((item, index) => {
                      const maxValue = Math.max(...categoryData.map(c => c.total));
                      const percentage = (item.total / maxValue) * 100;
                      return (
                        <div key={index} className="mb-4 pb-3" style={{ 
                          borderBottom: index < categoryData.length - 1 ? '2px solid #f0f0f0' : 'none'
                        }}>
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <div className="d-flex align-items-center">
                              <Badge 
                                bg="primary" 
                                className="me-3 px-3 py-2"
                                style={{
                                  background: `linear-gradient(135deg, ${pieData.datasets[0].backgroundColor[index]} 0%, ${pieData.datasets[0].borderColor[index]} 100%)`,
                                  border: 'none'
                                }}
                              >
                                {item._id}
                              </Badge>
                            </div>
                            <div className="text-end">
                              <h5 className="mb-0 fw-bold">${item.total.toFixed(2)}</h5>
                              <small className="text-muted">{item.count} transaction{item.count !== 1 ? 's' : ''}</small>
                            </div>
                          </div>
                          <div className="progress mb-2" style={{ height: '25px', borderRadius: '15px', overflow: 'hidden' }}>
                            <div
                              className="progress-bar fw-bold d-flex align-items-center justify-content-center"
                              role="progressbar"
                              style={{
                                width: `${percentage}%`,
                                background: `linear-gradient(135deg, ${pieData.datasets[0].backgroundColor[index]} 0%, ${pieData.datasets[0].borderColor[index]} 100%)`,
                                transition: 'width 0.6s ease'
                              }}
                              aria-valuenow={percentage}
                              aria-valuemin="0"
                              aria-valuemax="100"
                            >
                              <span className="text-white">{percentage.toFixed(0)}%</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <EmptyState
                    title="No category data"
                    message="Start adding expenses to see category breakdown."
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

export default Analytics;

