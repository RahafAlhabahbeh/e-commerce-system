import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaLeaf, FaRecycle, FaSeedling, FaShoppingBag } from 'react-icons/fa';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('/api/products');
        // Get first 4 products as featured
        setFeaturedProducts(response.data.products.slice(0, 4));
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const features = [
    {
      icon: <FaLeaf />,
      title: 'Eco-Friendly',
      description: 'All our products are environmentally conscious and sustainable.'
    },
    {
      icon: <FaRecycle />,
      title: 'Recyclable',
      description: 'Materials that can be recycled and reused multiple times.'
    },
    {
      icon: <FaSeedling />,
      title: 'Biodegradable',
      description: 'Products that naturally decompose without harming the environment.'
    },
    {
      icon: <FaShoppingBag />,
      title: 'Quality Assured',
      description: 'Premium quality products that last longer and reduce waste.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-success text-white py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h1 className="display-4 fw-bold mb-4">
                Sustainable Living Starts Here
              </h1>
              <p className="lead mb-4">
                Discover eco-friendly products that help you live sustainably 
                while protecting our planet for future generations.
              </p>
              <Button 
                as={Link} 
                to="/products" 
                variant="light" 
                size="lg"
                className="me-3"
              >
                Shop Now
              </Button>
              <Button 
                as={Link} 
                to="/signup" 
                variant="outline-light" 
                size="lg"
              >
                Join Us
              </Button>
            </Col>
            <Col lg={6} className="text-center">
              <FaLeaf size={200} className="opacity-25" />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <h2 className="text-center mb-5">Why Choose Eco Shop?</h2>
          <Row>
            {features.map((feature, index) => (
              <Col md={3} key={index} className="text-center mb-4">
                <div className="p-4">
                  <div className="text-success mb-3">
                    {React.cloneElement(feature.icon, { size: 50 })}
                  </div>
                  <h5>{feature.title}</h5>
                  <p className="text-muted">{feature.description}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Featured Products */}
      <section className="py-5 bg-light">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Featured Products</h2>
            <Button as={Link} to="/products" variant="outline-success">
              View All Products
            </Button>
          </div>
          
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-success" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <Row>
              {featuredProducts.map(product => (
                <Col lg={3} md={6} key={product.id} className="mb-4">
                  <ProductCard product={product} />
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </section>

      {/* Call to Action */}
      <section className="py-5">
        <Container>
          <Card className="bg-success text-white text-center">
            <Card.Body className="py-5">
              <h3 className="mb-3">Ready to Make a Difference?</h3>
              <p className="lead mb-4">
                Join thousands of customers who are already making eco-friendly choices.
              </p>
              <Button 
                as={Link} 
                to="/signup" 
                variant="light" 
                size="lg"
                className="me-3"
              >
                Get Started
              </Button>
              <Button 
                as={Link} 
                to="/products" 
                variant="outline-light" 
                size="lg"
              >
                Browse Products
              </Button>
            </Card.Body>
          </Card>
        </Container>
      </section>
    </div>
  );
};

export default Home; 