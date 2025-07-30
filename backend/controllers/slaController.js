const { queryLogsByApiIdWithRange } = require('../services/logService');

exports.getSlaReport = async (req, res) => {
  const { apiId } = req.params;
  const { start, end } = req.query;

  try {
    const logs = await queryLogsByApiIdWithRange(apiId, start, end);
    console.log('[SLA] Logs fetched:', logs); // DEBUG

    if (!Array.isArray(logs) || logs.length === 0) {
      return res.status(404).json({ message: 'No logs found for given criteria' });
    }

    const total = logs.length;
    const successCount = logs.filter(log => log?.success === true||log.success?.BOOL === true).length;
    const errorCount = total - successCount;
    const avgResponseTime = (
  logs.reduce((acc, log) => {
    const raw = log.responseTime?.N ?? log.responseTime ?? 0;
    return acc + Number(raw);
  }, 0) / total
).toFixed(2);


 const statusBreakdown = {};
logs.forEach(log => {
  const rawCode = log.statusCode?.N ?? log.statusCode;
  const code = rawCode?.toString();
  if (code) {
    statusBreakdown[code] = (statusBreakdown[code] || 0) + 1;
  }
})


    const uptime = ((successCount / total) * 100).toFixed(2);
    const downtime = (100 - uptime).toFixed(2);

    return res.json({
      apiId,
      start,
      end,
      totalRequests: total,
      successCount,
      errorCount,
      averageResponseTime: avgResponseTime,
      uptime,
      downtime,
      statusBreakdown
    });
  } catch (err) {
    console.error('[SLA Report Error]', err);
    res.status(500).json({ message: 'Error generating SLA report' });
  }
};

