// frontend/components/ProxyTester.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SummaryCard from './SummaryCard';

const ProxyTester = () => {
  const [apis, setApis] = useState([]);
  const [result, setResult] = useState(null);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const fetchApis = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/all');
        setApis(res.data);
      } catch (err) {
        console.error('Failed to fetch APIs:', err);
      }
    };

    fetchApis();
  }, []);

  const handleTest = async (apiId) => {
    setResult(null);
    try {
      const res = await axios.get(`http://localhost:5000/api/proxy/${apiId}`);
      setResult({ success: true, ...res.data });
    } catch (err) {
      setResult({
        success: false,
        message: err.response?.data?.message || 'Test failed',
      });
    }
  };

  const handleSummary = async (apiId) => {
    setSummary(null);
    try {
      const res = await axios.get(`http://localhost:5000/api/logs/${apiId}/summary`);
      setSummary(res.data);
    } catch (err) {
      console.error('Failed to fetch summary:', err);
    }
  };

  return (
    <div style={{ marginTop: '2rem' }}>
      <h2>Proxy Tester</h2>
      {apis.length === 0 ? (
        <p>No APIs registered yet.</p>
      ) : (
        <ul>
          {apis.map((api) => (
            <li key={api.id} style={{ marginBottom: '1rem' }}>
              <strong>{api.name}</strong> ({api.method}) – {api.url}
              <br />
              <button onClick={() => handleTest(api.id)}>Test</button>{' '}
              <button onClick={() => handleSummary(api.id)}>Show Analysis</button>
            </li>
          ))}
        </ul>
      )}

      {result && (
        <div style={{ marginTop: '1rem' }}>
          <h4>Test Result:</h4>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}

      {summary && (
        <div style={{ marginTop: '1rem' }}>
          <SummaryCard summary={summary} />
        </div>
      )}
    </div>
  );
};

export default ProxyTester;
