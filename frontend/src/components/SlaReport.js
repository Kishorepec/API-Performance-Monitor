// frontend/components/SlaReport.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const SlaReport = () => {
  const [apis, setApis] = useState([]);
  const [apiId, setApiId] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApis = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/all');
        setApis(res.data);
      } catch (err) {
        console.error('Failed to load APIs:', err.message);
        setError('Could not load APIs');
      }
    };
    fetchApis();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setReport(null);
    setError('');

    if (!apiId || !start || !end) {
      setError('All fields are required');
      return;
    }

    try {
      const res = await axios.get(`http://localhost:5000/api/sla-report/${apiId}`, {
        params: { start, end },
      });
      setReport(res.data);
    } catch (err) {
      console.error('[SLA Report Error]', err.message);
      setError(err.response?.data?.message || 'Error generating SLA report');
    }
  };

  return (
    <div style={{ marginTop: '2rem' }}>
      <h2>📋 SLA Report</h2>
      <form onSubmit={handleSubmit}>
        <select value={apiId} onChange={(e) => setApiId(e.target.value)} required>
          <option value="">Select API</option>
          {apis.map((api) => (
            <option key={api.id} value={api.id}>
              {api.name} ({api.method})
            </option>
          ))}
        </select>
        <input
          type="datetime-local"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          required
        />
        <input
          type="datetime-local"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
          required
        />
        <button type="submit">Get SLA Report</button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {report && (
        <div style={{ marginTop: '1rem', padding: '1rem', background: '#f4f4f4', borderRadius: '8px' }}>
          <h3>📊 Report for {report.apiId}</h3>
          <p><strong>Start:</strong> {report.start}</p>
          <p><strong>End:</strong> {report.end}</p>
          <p><strong>Total Requests:</strong> {report.totalRequests}</p>
          <p><strong>✅ Success Count:</strong> {report.successCount}</p>
          <p><strong>❌ Error Count:</strong> {report.errorCount}</p>
          <p><strong>⚡ Avg. Response Time:</strong> {report.averageResponseTime} ms</p>
          <p><strong>📈 Uptime:</strong> {report.uptime}%</p>
          <p><strong>📉 Downtime:</strong> {report.downtime}%</p>
          <h4>Status Codes:</h4>
          <ul>
            {Object.entries(report.statusBreakdown).map(([code, count]) => (
              <li key={code}><strong>{code}:</strong> {count}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SlaReport;