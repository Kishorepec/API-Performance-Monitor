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
        subject: `🚨 SLA Violation: ${api.name}`,
        body: `
          API Name: ${api.name}
          Uptime: ${uptime.toFixed(2)}%
          Expected: ${api.expectedUptime}%
          Total Requests: ${total}
          Time: ${new Date().toLocaleString()}
        `
      });
    } else {
      console.log(`[SLA] ✅ ${api.name} meets SLA (${uptime.toFixed(2)}%)`);
    }
  }
};
