import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaLeaf, FaRecycle, FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="text-center">
          <Col md={4}>
            <h5 className="mb-3">
              <FaLeaf className="me-2" />
              Eco Shop
            </h5>
            <p className="mb-0">
              Sustainable products for a better planet. 
              Join us in making eco-friendly choices.
            </p>
          </Col>
          <Col md={4}>
            <h6 className="mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/products" className="text-white text-decoration-none">Products</a></li>
              <li><a href="/cart" className="text-white text-decoration-none">Cart</a></li>
              <li><a href="/login" className="text-white text-decoration-none">Login</a></li>
            </ul>
          </Col>
          <Col md={4}>
            <h6 className="mb-3">Our Mission</h6>
            <p className="mb-0">
              <FaRecycle className="me-2" />
              Promoting sustainable living through eco-friendly products.
            </p>
          </Col>
        </Row>
        <Row className="mt-4">
          <Col className="text-center">
            <hr className="border-light" />
            <p className="mb-0">
              Made with <FaHeart className="text-danger" /> for the environment
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer; 