import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ErrorBoundary, Toast } from './components/common';
import PrivateRoute from './components/layout/PrivateRoute';
import Navbar from './components/layout/Navbar';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Dashboard from './components/analytics/Dashboard';
import TransactionsPage from './components/transactions/TransactionsPage';
import Budgets from './components/budgets/Budgets';
import Analytics from './components/analytics/Analytics';

/**
 * Main App Component
 * @returns {JSX.Element} App component
 */
function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <div className="App">
            <Navbar />
            <ErrorBoundary>
              <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/transactions"
              element={
                <PrivateRoute>
                  <TransactionsPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/budgets"
              element={
                <PrivateRoute>
                  <Budgets />
                </PrivateRoute>
              }
            />
            <Route
              path="/analytics"
              element={
                <PrivateRoute>
                  <Analytics />
                </PrivateRoute>
              }
            />
                <Route path="/" element={<Navigate to="/dashboard" />} />
              </Routes>
            </ErrorBoundary>
          </div>
          <Toast />
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
