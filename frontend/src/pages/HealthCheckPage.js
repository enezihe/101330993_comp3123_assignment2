// src/pages/HealthCheckPage.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const HealthCheckPage = () => {
  const [status, setStatus] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        // Call backend health endpoint on Docker port 8090
        const res = await axios.get('http://localhost:8090/health');
        // Save response data to local state
        setStatus(res.data);
        setError(''); // clear previous error if request succeeds
      } catch (err) {
        // Log full error object to browser console for debugging
        console.error('Health request error:', err);

        // Show error message from axios if available
        const message =
          err?.message ||
          err?.response?.statusText ||
          'Failed to reach backend service';

        setStatus(null);
        setError(message);
      }
    };

    fetchHealth();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Backend Health Check</h2>

      {status && (
        <pre>{JSON.stringify(status, null, 2)}</pre>
      )}

      {error && (
        <p style={{ color: 'red', whiteSpace: 'pre-wrap' }}>
          {error}
        </p>
      )}
    </div>
  );
};

export default HealthCheckPage;
