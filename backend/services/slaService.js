const { getAllApis } = require('./dynamoService');
const { queryLogsByApiId } = require('./logService');
const { sendAlertEmail } = require('./alertService');


exports.checkSlaViolations = async () => {
  const apis = await getAllApis();

  for (const api of apis) {
    const logs = await queryLogsByApiId(api.id);

    const total = logs.length;
    const success = logs.filter(log => log.success).length;
    const uptime = total > 0 ? (success / total) * 100 : 0;

    if (uptime < api.expectedUptime) {
      console.log(`[SLA] ❌ SLA violation for ${api.name}: ${uptime.toFixed(2)}% < ${api.expectedUptime}%`);

      await sendAlertEmail({
        apiName: api.name,
        statusCode: 'SLA-VIOLATION',
        error: `Uptime ${uptime.toFixed(2)}% is below SLA target of ${api.expectedUptime}%`
      });
    } else {
      console.log(`[SLA] ✅ ${api.name} meets SLA (${uptime.toFixed(2)}%)`);
    }
  }
};

