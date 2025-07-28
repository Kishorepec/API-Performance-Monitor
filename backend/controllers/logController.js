// backend/controllers/logController.js
const { queryLogsByApiId } = require('../services/logService');

exports.getLogSummary = async (req, res) => {
  const { apiId } = req.params;

  try {
    const logs = await queryLogsByApiId(apiId);
    if (!logs.length) {
      return res.status(404).json({ message: 'No logs found for this API.' });
    }

    const total = logs.length;
    const successCount = logs.filter(log => log.success).length;
    const errorCount = total - successCount;
    const avgResponseTime = (
      logs.reduce((sum, log) => sum + (log.responseTime || 0), 0) / total
    ).toFixed(2);

    const statusBreakdown = {};
    logs.forEach(log => {
      const code = log.statusCode;
      statusBreakdown[code] = (statusBreakdown[code] || 0) + 1;
    });

    res.json({
      apiId,
      totalRequests: total,
      successCount,
      errorCount,
      averageResponseTime: avgResponseTime,
      statusBreakdown
    });

  } catch (err) {
    console.error('Log summary error:', err);
    res.status(500).json({ message: 'Failed to generate summary.' });
  }
};
