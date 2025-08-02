import React, { useState } from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { FaShoppingCart, FaLeaf } from 'react-icons/fa';
import { useCart } from '../contexts/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [addingToCart, setAddingToCart] = useState(false);

  const handleAddToCart = async () => {
    setAddingToCart(true);
    // Simulate API call delay
    setTimeout(() => {
      addToCart(product, 1);
      setAddingToCart(false);
    }, 500);
  };

  return (
    <Card className="h-100 product-card border-0 shadow-sm">
      <div className="position-relative">
        <Card.Img 
          variant="top" 
          src={product.image_url} 
          alt={product.name}
          style={{ height: '200px', objectFit: 'cover' }}
        />
        {product.stock_quantity <= 5 && product.stock_quantity > 0 && (
          <Badge 
            bg="warning" 
            className="position-absolute top-0 end-0 m-2"
          >
            Low Stock
          </Badge>
        )}
        {product.stock_quantity === 0 && (
          <Badge 
            bg="danger" 
            className="position-absolute top-0 end-0 m-2"
          >
            Out of Stock
          </Badge>
        )}
      </div>
      
      <Card.Body className="d-flex flex-column">
        <div className="mb-2">
          <Badge bg="success" className="mb-2">
            <FaLeaf className="me-1" />
            {product.category}
          </Badge>
        </div>
        
        <Card.Title className="h6 mb-2">{product.name}</Card.Title>
        <Card.Text className="text-muted small mb-3">
          {product.description}
        </Card.Text>
        
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="h5 mb-0 text-success">
              ${parseFloat(product.price).toFixed(2)}
            </span>
            <small className="text-muted">
              {product.stock_quantity} in stock
            </small>
          </div>
          
          <Button
            variant="success"
            size="sm"
            className="w-100"
            onClick={handleAddToCart}
            disabled={addingToCart || product.stock_quantity === 0}
          >
            {addingToCart ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" />
                Adding...
              </>
            ) : (
              <>
                <FaShoppingCart className="me-2" />
                Add to Cart
              </>
            )}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard; 