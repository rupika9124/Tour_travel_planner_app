import React, { useEffect, useState } from 'react';
import {
  Container,
  Row,
  Col,
  Form,
  FormGroup,
  Button,
  Alert,
  Spinner,
  Label,
} from 'reactstrap';
import { BASE_URL } from '../utils/config';
import '../styles/admin.css';

const AdminDashboard = () => {
  const [form, setForm] = useState({
    title: '',
    city: '',
    address: '',
    distance: '',
    photo: '',
    desc: '',
    price: '',
    maxGroupSize: '',
    featured: false, // added featured field default false
  });

  const [editingTourId, setEditingTourId] = useState(null);
  const [message, setMessage] = useState(null);
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTours();
  }, []);

  const fetchTours = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/tours`);
      const data = await res.json();
      setTours(data.data);
    } catch (err) {
      setMessage('Failed to load tours.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editingTourId ? 'PUT' : 'POST';
    const url = editingTourId
      ? `${BASE_URL}/tours/${editingTourId}`
      : `${BASE_URL}/tours`;

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message);
      }

      const action = editingTourId ? 'updated' : 'created';
      setMessage(`Tour successfully ${action}!`);
      setForm({
        title: '',
        city: '',
        address: '',
        distance: '',
        photo: '',
        desc: '',
        price: '',
        maxGroupSize: '',
        featured: false,
      });
      setEditingTourId(null);
      fetchTours();
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    }
  };

  const handleEdit = (tour) => {
    setForm({
      ...tour,
      distance: tour.distance.toString(),
      price: tour.price.toString(),
      maxGroupSize: tour.maxGroupSize.toString(),
      featured: tour.featured || false,
    });
    setEditingTourId(tour._id);
    setMessage(null);
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/tours/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message);
      }
      setMessage('Tour deleted successfully!');
      fetchTours();
    } catch (err) {
      setMessage(`Delete failed: ${err.message}`);
    }
  };

  return (
    <section className="admin__section">
      <Container>
        <Row>
          <Col lg="12">
            <div className="admin__container">
              <div className="admin__form-wrapper">
                <div className="admin__header">
                  <h2>Admin Dashboard</h2>
                </div>

                {message && <Alert color="info">{message}</Alert>}

                <Form onSubmit={handleSubmit} className="admin__form">
                  {[
                    { name: 'title', placeholder: 'Tour Title', type: 'text' },
                    { name: 'city', placeholder: 'City', type: 'text' },
                    { name: 'address', placeholder: 'Address', type: 'text' },
                    { name: 'distance', placeholder: 'Distance (km)', type: 'number' },
                    { name: 'photo', placeholder: 'Photo URL', type: 'text' },
                    { name: 'desc', placeholder: 'Description', type: 'text' },
                    { name: 'price', placeholder: 'Price', type: 'number' },
                    { name: 'maxGroupSize', placeholder: 'Max Group Size', type: 'number' },
                  ].map(({ name, placeholder, type }) => (
                    <FormGroup key={name}>
                      <input
                        type={type}
                        placeholder={placeholder}
                        value={form[name]}
                        required
                        onChange={(e) =>
                          setForm({ ...form, [name]: e.target.value })
                        }
                      />
                    </FormGroup>
                  ))}

                  {/* Featured radio buttons */}
                  <FormGroup tag="fieldset" className="mb-3">
                    <legend>Featured</legend>
                    <FormGroup check inline>
                      <input
                        type="radio"
                        id="featured-yes"
                        name="featured"
                        value="true"
                        checked={form.featured === true}
                        onChange={() => setForm({ ...form, featured: true })}
                      />
                      <Label for="featured-yes" check>
                        Yes
                      </Label>
                    </FormGroup>
                    <FormGroup check inline>
                      <input
                        type="radio"
                        id="featured-no"
                        name="featured"
                        value="false"
                        checked={form.featured === false}
                        onChange={() => setForm({ ...form, featured: false })}
                      />
                      <Label for="featured-no" check>
                        No
                      </Label>
                    </FormGroup>
                  </FormGroup>

                  <Button type="submit" className="admin__btn">
                    {editingTourId ? 'Update Tour' : 'Create Tour'}
                  </Button>
                </Form>
              </div>

              <div className="admin__tours">
                <h4 className="admin__tour-header">All Tours</h4>
                {loading ? (
                  <Spinner color="primary" />
                ) : (
                  tours.map((tour) => (
                    <div key={tour._id} className="admin__tour-item">
                      <div>
                        <h5>{tour.title}</h5>
                        <p>
                          {tour.city}, {tour.distance} km
                        </p>
                      </div>
                      <div>
                        <Button
                          size="sm"
                          color="warning"
                          onClick={() => handleEdit(tour)}
                        >
                          Edit
                        </Button>{' '}
                        <Button
                          size="sm"
                          color="danger"
                          onClick={() => handleDelete(tour._id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AdminDashboard;
