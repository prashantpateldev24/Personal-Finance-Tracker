import React from 'react';
import { Spinner, Container } from 'react-bootstrap';

/**
 * Loading Spinner Component
 * @param {object} props - Component props
 * @param {string} props.message - Optional loading message
 * @param {string} props.size - Spinner size ('sm' | undefined)
 * @param {boolean} props.fullScreen - Whether to show full screen spinner
 */
const LoadingSpinner = ({ message = 'Loading...', size, fullScreen = false }) => {
  const content = (
    <div className={`d-flex flex-column align-items-center justify-content-center ${fullScreen ? 'vh-100' : 'p-5'}`}>
      <Spinner animation="border" role="status" size={size}>
        <span className="visually-hidden">{message}</span>
      </Spinner>
      {message && (
        <div className="mt-3 text-muted">{message}</div>
      )}
    </div>
  );

  if (fullScreen) {
    return <Container>{content}</Container>;
  }

  return content;
};

export default LoadingSpinner;

