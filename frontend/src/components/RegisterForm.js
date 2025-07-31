import React, { useState } from 'react';
import axios from 'axios';

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    method: 'GET',
    expectedUptime: 99.0,
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'expectedUptime' ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/register', formData);
      setMessage(res.data.message || 'API registered successfully!');
    } catch (err) {
      setMessage('Registration failed: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div style={styles.container}>
      <h2>📝 Register New API</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input name="name" placeholder="API Name" value={formData.name} onChange={handleChange} required style={styles.input} />
        <input type="url" name="url" placeholder="API URL" value={formData.url} onChange={handleChange} required style={styles.input} />
        <select name="method" value={formData.method} onChange={handleChange} style={styles.input}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
        <input type="number" name="expectedUptime" step="0.01" min="0" max="100" placeholder="Expected Uptime (%)" value={formData.expectedUptime} onChange={handleChange} style={styles.input} />
        <button type="submit" style={styles.button}>Register</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

const styles = {
  container: { marginTop: '2rem', padding: '1rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '400px' },
  input: { padding: '10px', fontSize: '1rem', borderRadius: '5px', border: '1px solid #ccc' },
  button: { padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px' },
};

export default RegisterForm;

