import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { Navbar as BootstrapNavbar, Nav, Container, Button, Badge } from 'react-bootstrap';
import { 
  FaChartLine, 
  FaExchangeAlt, 
  FaWallet, 
  FaChartBar, 
  FaSignOutAlt,
  FaUser
} from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" className="shadow">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/dashboard" className="fw-bold">
          <FaWallet className="me-2" />
          Finance Tracker
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link 
              as={Link} 
              to="/dashboard"
              className={isActive('/dashboard') ? 'active fw-semibold' : ''}
            >
              <FaChartLine className="me-1" />
              Dashboard
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/transactions"
              className={isActive('/transactions') ? 'active fw-semibold' : ''}
            >
              <FaExchangeAlt className="me-1" />
              Transactions
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/budgets"
              className={isActive('/budgets') ? 'active fw-semibold' : ''}
            >
              <FaWallet className="me-1" />
              Budgets
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/analytics"
              className={isActive('/analytics') ? 'active fw-semibold' : ''}
            >
              <FaChartBar className="me-1" />
              Analytics
            </Nav.Link>
          </Nav>
          <Nav>
            {user && (
              <>
                <span className="navbar-text me-3 d-flex align-items-center">
                  <FaUser className="me-2" />
                  <span className="d-none d-md-inline">Welcome, </span>
                  <Badge bg="primary" className="ms-1">{user.name}</Badge>
                </span>
                <Button variant="outline-light" onClick={handleLogout}>
                  <FaSignOutAlt className="me-1" />
                  Logout
                </Button>
              </>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;

