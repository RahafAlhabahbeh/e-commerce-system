import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Badge, Button, Dropdown } from 'react-bootstrap';
import { FaShoppingCart, FaUser, FaLeaf } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

const NavigationBar = () => {
  const { user, logout } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Navbar bg="white" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <FaLeaf className="me-2" />
          Eco Shop
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/products">Products</Nav.Link>
          </Nav>
          
          <Nav className="ms-auto d-flex align-items-center">
            <Nav.Link as={Link} to="/cart" className="position-relative me-3">
              <FaShoppingCart size={20} />
              {getCartCount() > 0 && (
                <Badge 
                  bg="success" 
                  className="position-absolute top-0 start-100 translate-middle"
                  style={{ fontSize: '0.7rem' }}
                >
                  {getCartCount()}
                </Badge>
              )}
            </Nav.Link>
            
            {user ? (
              <Dropdown>
                <Dropdown.Toggle variant="outline-success" id="dropdown-basic">
                  <FaUser className="me-1" />
                  {user.username}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  {user.isAdmin && (
                    <>
                      <Dropdown.Item as={Link} to="/admin">Admin Panel</Dropdown.Item>
                      <Dropdown.Item as={Link} to="/orders">Orders</Dropdown.Item>
                      <Dropdown.Divider />
                    </>
                  )}
                  <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              <div>
                <Button 
                  as={Link} 
                  to="/login" 
                  variant="outline-success" 
                  className="me-2"
                >
                  Login
                </Button>
                <Button as={Link} to="/signup" variant="success">
                  Sign Up
                </Button>
              </div>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar; 