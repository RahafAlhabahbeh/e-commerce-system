import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Alert, Button, Form } from 'react-bootstrap';
import { FaBox, FaUser, FaCalendar, FaDollarSign } from 'react-icons/fa';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const endpoint = user?.isAdmin ? '/api/orders' : '/api/orders/my-orders';
      const response = await axios.get(endpoint);
      setOrders(response.data.orders);
    } catch (error) {
      setError('Failed to load orders');
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`/api/orders/${orderId}/status`, { status: newStatus });
      setError('');
      fetchOrders(); // Refresh orders
    } catch (error) {
      setError('Failed to update order status');
    }
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      pending: 'warning',
      processing: 'info',
      shipped: 'primary',
      delivered: 'success',
      cancelled: 'danger'
    };
    return <Badge bg={statusColors[status] || 'secondary'}>{status}</Badge>;
  };

  if (loading) {
    return (
      <Container className="py-5">
        <div className="text-center">
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading orders...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h1 className="mb-2">
            {user?.isAdmin ? 'All Orders' : 'My Orders'}
          </h1>
          <p className="text-muted">
            {user?.isAdmin 
              ? 'Manage and track all customer orders'
              : 'Track your order history and status'
            }
          </p>
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" onClose={() => setError('')} dismissible>
          {error}
        </Alert>
      )}

      {orders.length === 0 ? (
        <Card className="border-0 shadow-sm">
          <Card.Body className="text-center py-5">
            <FaBox size={64} className="text-muted mb-3" />
            <h4>No orders found</h4>
            <p className="text-muted">
              {user?.isAdmin 
                ? 'No orders have been placed yet.'
                : 'You haven\'t placed any orders yet.'
              }
            </p>
          </Card.Body>
        </Card>
      ) : (
        <div>
          {orders.map(order => (
            <Card key={order.id} className="mb-4 border-0 shadow-sm">
              <Card.Header className="bg-light">
                <Row className="align-items-center">
                  <Col>
                    <div className="d-flex align-items-center">
                      <FaBox className="me-2 text-success" />
                      <strong>Order #{order.id}</strong>
                      <span className="ms-3">
                        {getStatusBadge(order.status)}
                      </span>
                    </div>
                  </Col>
                  <Col xs="auto">
                    <small className="text-muted">
                      <FaCalendar className="me-1" />
                      {new Date(order.created_at).toLocaleDateString()}
                    </small>
                  </Col>
                </Row>
              </Card.Header>
              <Card.Body>
                <Row className="mb-3">
                  <Col md={6}>
                    <div className="d-flex align-items-center mb-2">
                      <FaUser className="me-2 text-muted" />
                      <strong>Customer:</strong>
                      <span className="ms-2">{order.username || 'N/A'}</span>
                    </div>
                    <div className="d-flex align-items-center">
                      <FaDollarSign className="me-2 text-muted" />
                      <strong>Total:</strong>
                      <span className="ms-2 text-success h5 mb-0">
                        ${parseFloat(order.total_amount).toFixed(2)}
                      </span>
                    </div>
                  </Col>
                  {user?.isAdmin && (
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Update Status</Form.Label>
                        <div className="d-flex">
                          <Form.Select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            size="sm"
                            className="me-2"
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </Form.Select>
                        </div>
                      </Form.Group>
                    </Col>
                  )}
                </Row>

                <div className="border-top pt-3">
                  <h6>Order Items:</h6>
                  <div className="row">
                    {order.items?.map((item, index) => (
                      <div key={index} className="col-md-6 mb-2">
                        <div className="d-flex align-items-center">
                          <img 
                            src={item.product_image || 'https://via.placeholder.com/40'} 
                            alt={item.product_name}
                            style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                            className="rounded me-3"
                          />
                          <div>
                            <div className="fw-bold">{item.product_name}</div>
                            <small className="text-muted">
                              Qty: {item.quantity} × ${parseFloat(item.price_at_time).toFixed(2)}
                            </small>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>
      )}
    </Container>
  );
};

export default Orders; 