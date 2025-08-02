import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge, Alert, Spinner } from 'react-bootstrap';
import { FaShoppingCart, FaLeaf, FaArrowLeft } from 'react-icons/fa';
import axios from 'axios';
import { useCart } from '../contexts/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/products/${id}`);
      setProduct(response.data.product);
    } catch (error) {
      setError('Product not found or failed to load.');
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!product || product.stock_quantity === 0) return;
    
    setAddingToCart(true);
    // Simulate API call delay
    setTimeout(() => {
      addToCart(product, quantity);
      setAddingToCart(false);
    }, 500);
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= product?.stock_quantity) {
      setQuantity(newQuantity);
    }
  };

  if (loading) {
    return (
      <Container className="py-5">
        <div className="text-center">
          <Spinner animation="border" variant="success" />
          <p className="mt-3">Loading product...</p>
        </div>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          {error || 'Product not found'}
        </Alert>
        <Button variant="outline-secondary" onClick={() => navigate('/products')}>
          <FaArrowLeft className="me-2" />
          Back to Products
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Button 
        variant="outline-secondary" 
        onClick={() => navigate('/products')}
        className="mb-4"
      >
        <FaArrowLeft className="me-2" />
        Back to Products
      </Button>

      <Row>
        <Col lg={6} className="mb-4">
          <Card className="border-0">
            <Card.Img 
              variant="top" 
              src={product.image_url} 
              alt={product.name}
              style={{ height: '400px', objectFit: 'cover' }}
            />
          </Card>
        </Col>
        
        <Col lg={6}>
          <div className="mb-3">
            <Badge bg="success" className="mb-2">
              <FaLeaf className="me-1" />
              {product.category}
            </Badge>
            {product.stock_quantity <= 5 && product.stock_quantity > 0 && (
              <Badge bg="warning" className="ms-2">
                Low Stock
              </Badge>
            )}
            {product.stock_quantity === 0 && (
              <Badge bg="danger" className="ms-2">
                Out of Stock
              </Badge>
            )}
          </div>

          <h1 className="mb-3">{product.name}</h1>
          <h2 className="text-success mb-4">${parseFloat(product.price).toFixed(2)}</h2>
          
          <p className="text-muted mb-4">{product.description}</p>

          <div className="mb-4">
            <h6>Stock: {product.stock_quantity} available</h6>
            <small className="text-muted">
              {product.stock_quantity > 0 
                ? `${product.stock_quantity} items in stock`
                : 'Currently out of stock'
              }
            </small>
          </div>

          {product.stock_quantity > 0 && (
            <div className="mb-4">
              <label className="form-label">Quantity:</label>
              <div className="d-flex align-items-center">
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={() => handleQuantityChange(quantity - 1)}
                  disabled={quantity <= 1}
                  className="me-2"
                >
                  -
                </Button>
                <span className="mx-3">{quantity}</span>
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={() => handleQuantityChange(quantity + 1)}
                  disabled={quantity >= product.stock_quantity}
                  className="me-3"
                >
                  +
                </Button>
                <small className="text-muted">
                  Max: {product.stock_quantity}
                </small>
              </div>
            </div>
          )}

          <div className="d-grid gap-2">
            <Button
              variant="success"
              size="lg"
              onClick={handleAddToCart}
              disabled={addingToCart || product.stock_quantity === 0}
            >
              {addingToCart ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" />
                  Adding to Cart...
                </>
              ) : (
                <>
                  <FaShoppingCart className="me-2" />
                  Add to Cart - ${(parseFloat(product.price) * quantity).toFixed(2)}
                </>
              )}
            </Button>
          </div>

          {product.stock_quantity === 0 && (
            <Alert variant="warning" className="mt-3">
              This product is currently out of stock. Check back later!
            </Alert>
          )}
        </Col>
      </Row>

      {/* Additional Info Section */}
      <Row className="mt-5">
        <Col>
          <Card className="border-0 bg-light">
            <Card.Body>
              <h5>Product Details</h5>
              <Row>
                <Col md={6}>
                  <p><strong>Category:</strong> {product.category}</p>
                  <p><strong>Price:</strong> ${parseFloat(product.price).toFixed(2)}</p>
                </Col>
                <Col md={6}>
                  <p><strong>Stock:</strong> {product.stock_quantity} units</p>
                  <p><strong>Added:</strong> {new Date(product.created_at).toLocaleDateString()}</p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetail; 