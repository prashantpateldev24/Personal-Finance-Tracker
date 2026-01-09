import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaExchangeAlt } from 'react-icons/fa';
import TransactionForm from './TransactionForm';
import TransactionHistory from './TransactionHistory';

const TransactionsPage = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTransactionAdded = () => {
    setRefreshKey(prev => prev + 1);
  };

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
            <FaExchangeAlt className="me-3" />
            Transactions
          </h1>
          <p className="text-muted fs-5">Manage your income and expenses</p>
        </div>
        
        <Row className="g-4">
          <Col lg={4}>
            <TransactionForm onTransactionAdded={handleTransactionAdded} />
          </Col>
          <Col lg={8}>
            <TransactionHistory key={refreshKey} />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default TransactionsPage;

