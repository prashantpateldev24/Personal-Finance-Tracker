import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { FaInbox, FaPlus, FaChartBar } from 'react-icons/fa';

/**
 * Empty State Component
 * @param {object} props - Component props
 * @param {string} props.title - Title text
 * @param {string} props.message - Message text
 * @param {string} props.icon - Icon name ('inbox' | 'chart' | 'plus')
 * @param {Function} props.action - Optional action button callback
 * @param {string} props.actionLabel - Action button label
 */
const EmptyState = ({ 
  title = 'No data available', 
  message = 'Get started by adding your first item.',
  icon = 'inbox',
  action,
  actionLabel = 'Get Started'
}) => {
  const getIcon = () => {
    switch (icon) {
      case 'chart':
        return <FaChartBar size={48} className="text-muted mb-3" />;
      case 'plus':
        return <FaPlus size={48} className="text-muted mb-3" />;
      default:
        return <FaInbox size={48} className="text-muted mb-3" />;
    }
  };

  return (
    <Card className="text-center border-0 shadow-sm">
      <Card.Body className="py-5">
        {getIcon()}
        <h4 className="text-muted mb-2">{title}</h4>
        <p className="text-muted mb-4">{message}</p>
        {action && (
          <Button variant="primary" onClick={action}>
            {actionLabel}
          </Button>
        )}
      </Card.Body>
    </Card>
  );
};

export default EmptyState;

