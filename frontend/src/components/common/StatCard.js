import React from 'react';
import { Card } from 'react-bootstrap';
import { FaArrowUp, FaArrowDown, FaDollarSign, FaWallet } from 'react-icons/fa';

/**
 * Stat Card Component
 * @param {object} props - Component props
 * @param {string} props.title - Card title
 * @param {number} props.value - Stat value
 * @param {string} props.type - Card type ('income' | 'expense' | 'savings' | 'balance')
 * @param {string} props.icon - Optional icon name
 */
const StatCard = ({ title, value, type = 'balance', icon }) => {
  const getIcon = () => {
    if (icon) {
      switch (icon) {
        case 'income':
          return <FaArrowUp className="text-success" size={24} />;
        case 'expense':
          return <FaArrowDown className="text-danger" size={24} />;
        case 'savings':
          return <FaWallet className="text-primary" size={24} />;
        default:
          return <FaDollarSign className="text-info" size={24} />;
      }
    }
    return null;
  };

  const getColorClass = () => {
    switch (type) {
      case 'income':
        return 'text-success border-success';
      case 'expense':
        return 'text-danger border-danger';
      case 'savings':
        return value >= 0 ? 'text-success border-success' : 'text-danger border-danger';
      default:
        return value >= 0 ? 'text-success border-success' : 'text-danger border-danger';
    }
  };

  const formatValue = (val) => {
    if (val === null || val === undefined) return '0.00';
    return parseFloat(val).toFixed(2);
  };

  return (
    <Card className={`text-center h-100 shadow-sm border-top border-3 ${getColorClass()}`}>
      <Card.Body className="p-4">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="mb-0 text-muted small">{title}</Card.Title>
          {getIcon()}
        </div>
        <h2 className={`mb-0 fw-bold ${getColorClass().split(' ')[0]}`}>
          ${formatValue(value)}
        </h2>
      </Card.Body>
    </Card>
  );
};

export default StatCard;

