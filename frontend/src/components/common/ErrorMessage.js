import React from 'react';
import { Alert, Button } from 'react-bootstrap';

/**
 * Error Message Component
 * @param {object} props - Component props
 * @param {string} props.message - Error message to display
 * @param {Function} props.onRetry - Optional retry callback
 * @param {Function} props.onDismiss - Optional dismiss callback
 * @param {boolean} props.dismissible - Whether error can be dismissed
 */
const ErrorMessage = ({ 
  message, 
  onRetry, 
  onDismiss, 
  dismissible = true 
}) => {
  if (!message) return null;

  return (
    <Alert variant="danger" dismissible={dismissible} onClose={onDismiss}>
      <Alert.Heading>Error</Alert.Heading>
      <p>{message}</p>
      {onRetry && (
        <>
          <hr />
          <div className="d-flex justify-content-end">
            <Button variant="outline-danger" onClick={onRetry}>
              Retry
            </Button>
          </div>
        </>
      )}
    </Alert>
  );
};

export default ErrorMessage;

