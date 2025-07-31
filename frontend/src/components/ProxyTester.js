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
      setResult({ success: false, message: err.response?.data?.message || 'Test failed' });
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
    <div style={styles.container}>
      <h2>🔌 Proxy Tester</h2>
      {apis.length === 0 ? (
        <p>No APIs registered yet.</p>
      ) : (
        <ul style={styles.apiList}>
          {apis.map((api) => (
            <li key={api.id} style={styles.apiItem}>
              <strong>{api.name}</strong> ({api.method})<br />
              <span style={styles.apiUrl}>{api.url}</span><br />
              <button style={styles.button} onClick={() => handleTest(api.id)}>▶️ Test</button>
              <button style={{ ...styles.button, backgroundColor: '#28a745' }} onClick={() => handleSummary(api.id)}>📈 Show Analysis</button>
            </li>
          ))}
        </ul>
      )}

      {result && (
        <div style={styles.result}>
          <h4>🧪 Test Result</h4>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}

      {summary && <SummaryCard summary={summary} />}
    </div>
  );
};

const styles = {
  container: { marginTop: '2rem', padding: '1rem' },
  apiList: { listStyleType: 'none', padding: 0 },
  apiItem: { marginBottom: '1rem', backgroundColor: '#f1f1f1', padding: '1rem', borderRadius: '8px' },
  apiUrl: { color: '#555', fontSize: '0.9rem' },
  button: { marginRight: '10px', padding: '6px 12px', border: 'none', borderRadius: '5px', backgroundColor: '#007bff', color: 'white', cursor: 'pointer' },
  result: { marginTop: '1rem', padding: '1rem', backgroundColor: '#eef', borderRadius: '6px' },
};

export default ProxyTester;


