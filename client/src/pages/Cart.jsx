import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Alert, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaShoppingCart, FaArrowLeft, FaCreditCard } from 'react-icons/fa';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutMessage, setCheckoutMessage] = useState('');

  const handleQuantityChange = (productId, newQuantity) => {
    updateQuantity(productId, newQuantity);
  };

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (cart.length === 0) {
      return;
    }

    setCheckingOut(true);
    try {
      const orderData = {
        items: cart.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          price: parseFloat(item.price)
        })),
        totalAmount: getCartTotal()
      };

      await axios.post('/api/orders', orderData);
      setCheckoutMessage('Order placed successfully! Thank you for your purchase.');
      clearCart();
      
      // Redirect to orders page after a delay
      setTimeout(() => {
        navigate('/orders');
      }, 2000);
    } catch (error) {
      setCheckoutMessage('Failed to place order. Please try again.');
      console.error('Checkout error:', error);
    } finally {
      setCheckingOut(false);
    }
  };

  if (cart.length === 0) {
    return (
      <Container className="py-5">
        <div className="text-center">
          <FaShoppingCart size={64} className="text-muted mb-3" />
          <h3>Your cart is empty</h3>
          <p className="text-muted mb-4">
            Looks like you haven't added any products to your cart yet.
          </p>
          <Button as={Link} to="/products" variant="success">
            Start Shopping
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <Button 
            variant="outline-secondary" 
            onClick={() => navigate('/products')}
            className="mb-3"
          >
            <FaArrowLeft className="me-2" />
            Continue Shopping
          </Button>
          <h1>Shopping Cart</h1>
          <p className="text-muted">
            You have {cart.length} item{cart.length !== 1 ? 's' : ''} in your cart
          </p>
        </Col>
      </Row>

      {checkoutMessage && (
        <Alert 
          variant={checkoutMessage.includes('successfully') ? 'success' : 'danger'}
          className="mb-4"
        >
          {checkoutMessage}
        </Alert>
      )}

      <Row>
        <Col lg={8}>
          {cart.map(item => (
            <Card key={item.id} className="mb-3 border-0 shadow-sm">
              <Card.Body>
                <Row className="align-items-center">
                  <Col md={2}>
                    <img 
                      src={item.image_url} 
                      alt={item.name}
                      className="img-fluid rounded"
                      style={{ height: '80px', objectFit: 'cover' }}
                    />
                  </Col>
                  <Col md={4}>
                    <h6 className="mb-1">{item.name}</h6>
                    <p className="text-muted small mb-0">{item.description}</p>
                    <Badge bg="success" className="mt-1">
                      {item.category}
                    </Badge>
                  </Col>
                  <Col md={2} className="text-center">
                    <span className="h6 text-success">
                      ${parseFloat(item.price).toFixed(2)}
                    </span>
                  </Col>
                  <Col md={2} className="text-center">
                    <div className="d-flex align-items-center justify-content-center">
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </Button>
                      <span className="mx-3">{item.quantity}</span>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      >
                        +
                      </Button>
                    </div>
                  </Col>
                  <Col md={1} className="text-center">
                    <span className="h6">
                      ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                    </span>
                  </Col>
                  <Col md={1} className="text-center">
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <FaTrash />
                    </Button>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))}
        </Col>

        <Col lg={4}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-success text-white">
              <h5 className="mb-0">Order Summary</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping:</span>
                <span className="text-success">FREE</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <strong>Total:</strong>
                <strong className="h5 text-success mb-0">
                  ${getCartTotal().toFixed(2)}
                </strong>
              </div>

              {!user ? (
                <Alert variant="info" className="mb-3">
                  Please <Link to="/login">login</Link> to complete your purchase.
                </Alert>
              ) : null}

              <div className="d-grid gap-2">
                <Button
                  variant="success"
                  size="lg"
                  onClick={handleCheckout}
                  disabled={checkingOut || !user}
                >
                  {checkingOut ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <FaCreditCard className="me-2" />
                      Checkout
                    </>
                  )}
                </Button>
                
                <Button
                  variant="outline-danger"
                  onClick={clearCart}
                  disabled={checkingOut}
                >
                  Clear Cart
                </Button>
              </div>

              <div className="mt-3">
                <small className="text-muted">
                  <strong>Eco-friendly shipping:</strong> We use sustainable packaging 
                  and carbon-neutral shipping methods.
                </small>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart; 