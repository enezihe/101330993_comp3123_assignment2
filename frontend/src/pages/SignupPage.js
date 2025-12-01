// frontend/src/pages/SignupPage.js
import React, { useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useNavigate } from 'react-router-dom';

const SignupPage = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [error,    setError]    = useState('');
  const [success,  setSuccess]  = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      // IMPORTANT: this must be /user/signup (because backend route is /api/v1/user/signup)
      const res = await axiosClient.post('/user/signup', {
        username,
        email,
        password,
      });

      console.log('Signup response:', res.data);
      setSuccess(res.data.message || 'User created successfully');

      // Optionally redirect to login after a short delay
      setTimeout(() => {
        navigate('/login');
      }, 1000);
    } catch (err) {
      console.error('Signup error (frontend):', err);
      setError(err?.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>User Signup</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}

      <form onSubmit={handleSignup} style={{ maxWidth: 300 }}>
        <label>Username</label><br />
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        /><br /><br />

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

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default SignupPage;
