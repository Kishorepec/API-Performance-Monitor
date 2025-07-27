// frontend/components/RegisterForm.js
import React, { useState } from 'react';
import axios from 'axios';

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    method: 'GET',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/register', formData);
      setMessage(res.data.message || 'API registered successfully!');
    } catch (err) {
      setMessage('Registration failed: ' + err.response?.data?.message || err.message);
    }
  };

  return (
    <div>
      <h2>Register API</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="API Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="url"
          name="url"
          placeholder="API URL"
          value={formData.url}
          onChange={handleChange}
          required
        />
        <select name="method" value={formData.method} onChange={handleChange}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
        <button type="submit">Register</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default RegisterForm;

