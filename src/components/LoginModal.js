import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const LoginPage = () => {
  const [show, setShow] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    gmail: "",
    password: "",
    number: "",
    otp: "",
  });

  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    handleClose(); // Close modal after submission
  };

  return (
    <section className="search-section">
      <div className="container d-flex justify-content-center align-items-center">
        {/* Single Search Fields */}
        <input
          type="text"
          placeholder="Search positions"
          className="form-control mx-2"
        />
        <input
          type="text"
          placeholder="Search company"
          className="form-control mx-2"
        />
        <input
          type="text"
          placeholder="Search location"
          className="form-control mx-2"
        />
        {/* Single Search Button */}
        <button className="btn btn-primary mx-2">Search</button>
        {/* Login Button */}
        <Button variant="primary" className="mx-2" onClick={handleShow}>
          Login
        </Button>
      </div>

      {/* Login Modal */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Login</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Gmail</Form.Label>
              <Form.Control
                type="email"
                name="gmail"
                value={formData.gmail}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Number</Form.Label>
              <Form.Control
                type="text"
                name="number"
                value={formData.number}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>OTP</Form.Label>
              <Form.Control
                type="text"
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                placeholder="Enter OTP"
                required
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              Submit
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </section>
  );
};

export default LoginPage;
