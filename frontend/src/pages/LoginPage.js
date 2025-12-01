// src/pages/LoginPage.js
import React, { useContext, useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // Send login credentials to backend
      const res = await axiosClient.post('/user/login', {
        email,
        password,
      });

      console.log('Login response:', res.data);

      const token    = res.data.token;
      const userData = res.data.user;

      if (!token) {
        setError('Login succeeded but no token was returned from server.');
        return;
      }

      // Save token + user via AuthContext (also writes to localStorage)
      login(token, userData);

      // Redirect to employee list
      navigate('/employees');
    } catch (err) {
      console.error('Login error:', err);
      setError(err?.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>User Login</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleLogin} style={{ maxWidth: 300 }}>
        <label>Email</label><br />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br /><br />

        <label>Password</label><br />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        /><br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginPage;
