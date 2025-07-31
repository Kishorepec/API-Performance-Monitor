import React from 'react';

const SummaryCard = ({ summary }) => {
  if (!summary) return null;
  const uptime = ((summary.successCount / summary.totalRequests) * 100).toFixed(2);
  const downtime = (100 - uptime).toFixed(2);

  return (
    <div style={styles.card}>
      <h3>📊 API Summary</h3>
      <p><strong>Total Requests:</strong> {summary.totalRequests}</p>
      <p><strong>✅ Success Count:</strong> {summary.successCount}</p>
      <p><strong>❌ Error Count:</strong> {summary.errorCount}</p>
      <p><strong>⚡ Average Latency:</strong> {summary.averageResponseTime} ms</p>
      <p><strong>📈 Uptime:</strong> {uptime}%</p>
      <p><strong>📉 Downtime:</strong> {downtime}%</p>
      <h4>Status Breakdown:</h4>
      <ul>
        {Object.entries(summary.statusBreakdown).map(([code, count]) => (
          <li key={code}><strong>{code}:</strong> {count}</li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #ddd',
    padding: '1rem',
    marginTop: '1rem',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9',
  },
};

export default SummaryCard;

